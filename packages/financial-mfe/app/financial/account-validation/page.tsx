'use client'

import { useState } from 'react'
import { 
  Shield, 
  Download, 
  FileText, 
  RefreshCw, 
  Calendar,
  Building,
  DollarSign,
  CheckCircle,
  AlertCircle,
  XCircle,
  TrendingUp,
  TrendingDown,
  Eye,
  Settings,
  Filter,
  Search,
  IndianRupee,
  Calculator,
  PieChart,
  Target,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  MoreHorizontal,
  Copy,
  Move,
  RotateCcw,
  CheckSquare,
  Square,
  PlusCircle,
  MinusCircle,
  BookOpen,
  FileSpreadsheet,
  Mail,
  Hash,
  Percent,
  Building2,
  Car,
  Laptop,
  Briefcase,
  Users,
  ShoppingCart,
  Wrench,
  Truck,
  CreditCard,
  PiggyBank,
  Landmark,
  Coins,
  Package,
  Receipt,
  BarChart3,
  LineChart,
  Activity,
  Zap,
  Award,
  Star,
  Plus,
  Edit,
  Trash2,
  Save,
  Database,
  Globe,
  Lock,
  Unlock,
  Key,
  Tag,
  FileCheck,
  FileX,
  AlertTriangle,
  Info,
  HelpCircle,
  FolderOpen,
  File,
  Archive,
  Clock,
  CheckCircle2,
  XCircle2,
  Loader2,
  User,
  UserCheck,
  UserX,
  History,
  Timeline,
  Calendar as CalendarIcon,
  Clock3,
  Timer,
  Stopwatch,
  Hourglass,
  Play,
  Pause,
  Square as SquareIcon,
  Circle,
  Triangle,
  Hexagon,
  Octagon,
  Pentagon,
  Diamond,
  Heart,
  Star as StarIcon,
  Moon,
  Sun,
  Cloud,
  CloudRain,
  CloudSnow,
  CloudLightning,
  CloudDrizzle,
  CloudFog,
  CloudHail,
  CloudSleet,
  CloudSun,
  CloudMoon,
  CloudSunRain,
  CloudMoonRain,
  CloudSnow,
  CloudLightning,
  CloudDrizzle,
  CloudFog,
  CloudHail,
  CloudSleet,
  CloudSun,
  CloudMoon,
  CloudSunRain,
  CloudMoonRain
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'

export default function AccountValidation() {
  const [activeTab, setActiveTab] = useState('validation')
  const [showValidationReport, setShowValidationReport] = useState(false)
  const [showAuditDetails, setShowAuditDetails] = useState(false)
  const [showExport, setShowExport] = useState(false)

  const [validationFilters, setValidationFilters] = useState({
    ruleType: 'all',
    status: 'all',
    dateRange: 'all'
  })

  const [auditFilters, setAuditFilters] = useState({
    dateRange: '2024-01-01',
    endDate: '2024-12-31',
    user: 'all',
    action: 'all',
    account: 'all'
  })

  // Validation Results Data
  const validationResults = [
    { code: '1001', name: 'Cash in Hand', type: 'ASSETS', status: 'Passed', issues: 'None', lastChecked: '2024-03-20 14:30' },
    { code: '1002', name: 'HDFC Bank', type: 'ASSETS', status: 'Passed', issues: 'None', lastChecked: '2024-03-20 14:30' },
    { code: '1003', name: 'SBI Bank', type: 'ASSETS', status: 'Warning', issues: 'Missing HSN code', lastChecked: '2024-03-20 14:30' },
    { code: '1010', name: 'Inventory', type: 'ASSETS', status: 'Passed', issues: 'None', lastChecked: '2024-03-20 14:30' },
    { code: '1020', name: 'Accounts Receivable', type: 'ASSETS', status: 'Failed', issues: 'Invalid parent account', lastChecked: '2024-03-20 14:30' },
    { code: '2001', name: 'Accounts Payable', type: 'LIABILITIES', status: 'Passed', issues: 'None', lastChecked: '2024-03-20 14:30' },
    { code: '3001', name: 'Owner\'s Equity', type: 'EQUITY', status: 'Passed', issues: 'None', lastChecked: '2024-03-20 14:30' },
    { code: '4001', name: 'Sales Revenue', type: 'REVENUE', status: 'Warning', issues: 'Missing GST rate', lastChecked: '2024-03-20 14:30' },
    { code: '5001', name: 'Operating Expenses', type: 'EXPENSES', status: 'Failed', issues: 'Duplicate account code', lastChecked: '2024-03-20 14:30' }
  ]

  // Audit Trail Data
  const auditTrail = [
    { date: '2024-03-20 14:30', user: 'John Doe', action: 'Updated', account: 'Cash in Hand', details: 'Balance: ₹12,34,567', ip: '192.168.1.100' },
    { date: '2024-03-20 14:25', user: 'Jane Smith', action: 'Created', account: 'New Bank Account', details: 'HDFC Bank Account', ip: '192.168.1.101' },
    { date: '2024-03-20 14:20', user: 'Admin', action: 'Activated', account: 'Inventory', details: 'Status: Active', ip: '192.168.1.102' },
    { date: '2024-03-20 14:15', user: 'John Doe', action: 'Updated', account: 'Sales Revenue', details: 'GST Rate: 18%', ip: '192.168.1.100' },
    { date: '2024-03-20 14:10', user: 'Jane Smith', action: 'Deleted', account: 'Old Account', details: 'Account Removed', ip: '192.168.1.101' },
    { date: '2024-03-20 14:05', user: 'Admin', action: 'Created', account: 'New Expense', details: 'Operating Expenses', ip: '192.168.1.102' },
    { date: '2024-03-20 14:00', user: 'John Doe', action: 'Updated', account: 'Accounts Payable', details: 'Balance: ₹34,56,789', ip: '192.168.1.100' },
    { date: '2024-03-19 16:30', user: 'Jane Smith', action: 'Created', account: 'New Revenue', details: 'Service Revenue', ip: '192.168.1.101' },
    { date: '2024-03-19 16:25', user: 'Admin', action: 'Updated', account: 'Owner\'s Equity', details: 'Balance: ₹1,00,00,000', ip: '192.168.1.102' },
    { date: '2024-03-19 16:20', user: 'John Doe', action: 'Activated', account: 'Fixed Assets', details: 'Status: Active', ip: '192.168.1.100' }
  ]

  // Compliance Checks Data
  const complianceChecks = [
    { check: 'Chart of Accounts Structure Valid', status: 'Passed', description: 'All accounts follow proper hierarchy rules' },
    { check: 'Account Codes Follow Standard Format', status: 'Passed', description: 'All account codes are properly formatted' },
    { check: 'Parent-Child Relationships Valid', status: 'Passed', description: 'No circular references or invalid relationships' },
    { check: 'Account Types Properly Classified', status: 'Passed', description: 'All accounts have correct type assignments' },
    { check: 'GST Configuration Complete', status: 'Passed', description: 'All applicable accounts have GST settings' },
    { check: 'Opening Balances Balanced', status: 'Passed', description: 'All opening balances are properly recorded' },
    { check: 'Trial Balance Matches', status: 'Passed', description: 'Trial balance is properly balanced' },
    { check: 'Balance Sheet Balances', status: 'Passed', description: 'Balance sheet totals are correct' },
    { check: 'P&L Statement Complete', status: 'Passed', description: 'Profit & Loss statement is complete' },
    { check: 'All Required Fields Populated', status: 'Passed', description: 'All mandatory fields are filled' }
  ]

  // Helper functions
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount)
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Passed':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Passed</Badge>
      case 'Warning':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Warning</Badge>
      case 'Failed':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Failed</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Passed':
        return <CheckCircle className="h-5 w-5 text-green-600" />
      case 'Warning':
        return <AlertTriangle className="h-5 w-5 text-yellow-600" />
      case 'Failed':
        return <XCircle className="h-5 w-5 text-red-600" />
      default:
        return <Circle className="h-5 w-5 text-gray-600" />
    }
  }

  const getAccountTypeColor = (type: string) => {
    switch (type) {
      case 'ASSETS': return 'text-blue-600'
      case 'LIABILITIES': return 'text-red-600'
      case 'EQUITY': return 'text-green-600'
      case 'REVENUE': return 'text-purple-600'
      case 'EXPENSES': return 'text-orange-600'
      default: return 'text-gray-600'
    }
  }

  const getActionIcon = (action: string) => {
    switch (action) {
      case 'Created':
        return <Plus className="h-4 w-4 text-green-600" />
      case 'Updated':
        return <Edit className="h-4 w-4 text-blue-600" />
      case 'Deleted':
        return <Trash2 className="h-4 w-4 text-red-600" />
      case 'Activated':
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case 'Deactivated':
        return <XCircle className="h-4 w-4 text-red-600" />
      default:
        return <Activity className="h-4 w-4 text-gray-600" />
    }
  }

  const getActionColor = (action: string) => {
    switch (action) {
      case 'Created':
        return 'text-green-600'
      case 'Updated':
        return 'text-blue-600'
      case 'Deleted':
        return 'text-red-600'
      case 'Activated':
        return 'text-green-600'
      case 'Deactivated':
        return 'text-red-600'
      default:
        return 'text-gray-600'
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                <Shield className="h-8 w-8 text-purple-600" />
                Account Validation & Audit Trail
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                📊 Financial Management &gt; 🛡️ Validation &amp; Audit &gt; 📋 Compliance &amp; History
              </p>
            </div>
            <div className="flex gap-2 items-center">
              <Button variant="outline" onClick={() => setShowValidationReport(true)}>
                <FileText className="h-4 w-4 mr-2" />
                Validation Report
              </Button>
              <Button variant="outline" onClick={() => setShowExport(true)}>
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              'use client'

import { useState } from 'react'
import { 
  Shield, 
  Download, 
  FileText, 
  RefreshCw, 
  Calendar,
  Building,
  DollarSign,
  CheckCircle,
  AlertCircle,
  XCircle,
  TrendingUp,
  TrendingDown,
  Eye,
  Settings,
  Filter,
  Search,
  IndianRupee,
  Calculator,
  PieChart,
  Target,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  MoreHorizontal,
  Copy,
  Move,
  RotateCcw,
  CheckSquare,
  Square,
  PlusCircle,
  MinusCircle,
  BookOpen,
  FileSpreadsheet,
  Mail,
  Hash,
  Percent,
  Building2,
  Car,
  Laptop,
  Briefcase,
  Users,
  ShoppingCart,
  Wrench,
  Truck,
  CreditCard,
  PiggyBank,
  Landmark,
  Coins,
  Package,
  Receipt,
  BarChart3,
  LineChart,
  Activity,
  Zap,
  Award,
  Star,
  Plus,
  Edit,
  Trash2,
  Save,
  Database,
  Globe,
  Lock,
  Unlock,
  Key,
  Tag,
  FileCheck,
  FileX,
  AlertTriangle,
  Info,
  HelpCircle,
  FolderOpen,
  File,
  Archive,
  Clock,
  CheckCircle2,
  XCircle2,
  Loader2,
  User,
  UserCheck,
  UserX,
  History,
  Timeline,
  Calendar as CalendarIcon,
  Clock3,
  Timer,
  Stopwatch,
  Hourglass,
  Play,
  Pause,
  Square as SquareIcon,
  Circle,
  Triangle,
  Hexagon,
  Octagon,
  Pentagon,
  Diamond,
  Heart,
  Star as StarIcon,
  Moon,
  Sun,
  Cloud,
  CloudRain,
  CloudSnow,
  CloudLightning,
  CloudDrizzle,
  CloudFog,
  CloudHail,
  CloudSleet,
  CloudSun,
  CloudMoon,
  CloudSunRain,
  CloudMoonRain,
  CloudSnow,
  CloudLightning,
  CloudDrizzle,
  CloudFog,
  CloudHail,
  CloudSleet,
  CloudSun,
  CloudMoon,
  CloudSunRain,
  CloudMoonRain
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'

export default function AccountValidation() {
  const [activeTab, setActiveTab] = useState('validation')
  const [showValidationReport, setShowValidationReport] = useState(false)
  const [showAuditDetails, setShowAuditDetails] = useState(false)
  const [showExport, setShowExport] = useState(false)

  const [validationFilters, setValidationFilters] = useState({
    ruleType: 'all',
    status: 'all',
    dateRange: 'all'
  })

  const [auditFilters, setAuditFilters] = useState({
    dateRange: '2024-01-01',
    endDate: '2024-12-31',
    user: 'all',
    action: 'all',
    account: 'all'
  })

  // Validation Results Data
  const validationResults = [
    { code: '1001', name: 'Cash in Hand', type: 'ASSETS', status: 'Passed', issues: 'None', lastChecked: '2024-03-20 14:30' },
    { code: '1002', name: 'HDFC Bank', type: 'ASSETS', status: 'Passed', issues: 'None', lastChecked: '2024-03-20 14:30' },
    { code: '1003', name: 'SBI Bank', type: 'ASSETS', status: 'Warning', issues: 'Missing HSN code', lastChecked: '2024-03-20 14:30' },
    { code: '1010', name: 'Inventory', type: 'ASSETS', status: 'Passed', issues: 'None', lastChecked: '2024-03-20 14:30' },
    { code: '1020', name: 'Accounts Receivable', type: 'ASSETS', status: 'Failed', issues: 'Invalid parent account', lastChecked: '2024-03-20 14:30' },
    { code: '2001', name: 'Accounts Payable', type: 'LIABILITIES', status: 'Passed', issues: 'None', lastChecked: '2024-03-20 14:30' },
    { code: '3001', name: 'Owner\'s Equity', type: 'EQUITY', status: 'Passed', issues: 'None', lastChecked: '2024-03-20 14:30' },
    { code: '4001', name: 'Sales Revenue', type: 'REVENUE', status: 'Warning', issues: 'Missing GST rate', lastChecked: '2024-03-20 14:30' },
    { code: '5001', name: 'Operating Expenses', type: 'EXPENSES', status: 'Failed', issues: 'Duplicate account code', lastChecked: '2024-03-20 14:30' }
  ]

  // Audit Trail Data
  const auditTrail = [
    { date: '2024-03-20 14:30', user: 'John Doe', action: 'Updated', account: 'Cash in Hand', details: 'Balance: ₹12,34,567', ip: '192.168.1.100' },
    { date: '2024-03-20 14:25', user: 'Jane Smith', action: 'Created', account: 'New Bank Account', details: 'HDFC Bank Account', ip: '192.168.1.101' },
    { date: '2024-03-20 14:20', user: 'Admin', action: 'Activated', account: 'Inventory', details: 'Status: Active', ip: '192.168.1.102' },
    { date: '2024-03-20 14:15', user: 'John Doe', action: 'Updated', account: 'Sales Revenue', details: 'GST Rate: 18%', ip: '192.168.1.100' },
    { date: '2024-03-20 14:10', user: 'Jane Smith', action: 'Deleted', account: 'Old Account', details: 'Account Removed', ip: '192.168.1.101' },
    { date: '2024-03-20 14:05', user: 'Admin', action: 'Created', account: 'New Expense', details: 'Operating Expenses', ip: '192.168.1.102' },
    { date: '2024-03-20 14:00', user: 'John Doe', action: 'Updated', account: 'Accounts Payable', details: 'Balance: ₹34,56,789', ip: '192.168.1.100' },
    { date: '2024-03-19 16:30', user: 'Jane Smith', action: 'Created', account: 'New Revenue', details: 'Service Revenue', ip: '192.168.1.101' },
    { date: '2024-03-19 16:25', user: 'Admin', action: 'Updated', account: 'Owner\'s Equity', details: 'Balance: ₹1,00,00,000', ip: '192.168.1.102' },
    { date: '2024-03-19 16:20', user: 'John Doe', action: 'Activated', account: 'Fixed Assets', details: 'Status: Active', ip: '192.168.1.100' }
  ]

  // Compliance Checks Data
  const complianceChecks = [
    { check: 'Chart of Accounts Structure Valid', status: 'Passed', description: 'All accounts follow proper hierarchy rules' },
    { check: 'Account Codes Follow Standard Format', status: 'Passed', description: 'All account codes are properly formatted' },
    { check: 'Parent-Child Relationships Valid', status: 'Passed', description: 'No circular references or invalid relationships' },
    { check: 'Account Types Properly Classified', status: 'Passed', description: 'All accounts have correct type assignments' },
    { check: 'GST Configuration Complete', status: 'Passed', description: 'All applicable accounts have GST settings' },
    { check: 'Opening Balances Balanced', status: 'Passed', description: 'All opening balances are properly recorded' },
    { check: 'Trial Balance Matches', status: 'Passed', description: 'Trial balance is properly balanced' },
    { check: 'Balance Sheet Balances', status: 'Passed', description: 'Balance sheet totals are correct' },
    { check: 'P&L Statement Complete', status: 'Passed', description: 'Profit & Loss statement is complete' },
    { check: 'All Required Fields Populated', status: 'Passed', description: 'All mandatory fields are filled' }
  ]

  // Helper functions
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount)
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Passed':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Passed</Badge>
      case 'Warning':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Warning</Badge>
      case 'Failed':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Failed</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Passed':
        return <CheckCircle className="h-5 w-5 text-green-600" />
      case 'Warning':
        return <AlertTriangle className="h-5 w-5 text-yellow-600" />
      case 'Failed':
        return <XCircle className="h-5 w-5 text-red-600" />
      default:
        return <Circle className="h-5 w-5 text-gray-600" />
    }
  }

  const getAccountTypeColor = (type: string) => {
    switch (type) {
      case 'ASSETS': return 'text-blue-600'
      case 'LIABILITIES': return 'text-red-600'
      case 'EQUITY': return 'text-green-600'
      case 'REVENUE': return 'text-purple-600'
      case 'EXPENSES': return 'text-orange-600'
      default: return 'text-gray-600'
    }
  }

  const getActionIcon = (action: string) => {
    switch (action) {
      case 'Created':
        return <Plus className="h-4 w-4 text-green-600" />
      case 'Updated':
        return <Edit className="h-4 w-4 text-blue-600" />
      case 'Deleted':
        return <Trash2 className="h-4 w-4 text-red-600" />
      case 'Activated':
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case 'Deactivated':
        return <XCircle className="h-4 w-4 text-red-600" />
      default:
        return <Activity className="h-4 w-4 text-gray-600" />
    }
  }

  const getActionColor = (action: string) => {
    switch (action) {
      case 'Created':
        return 'text-green-600'
      case 'Updated':
        return 'text-blue-600'
      case 'Deleted':
        return 'text-red-600'
      case 'Activated':
        return 'text-green-600'
      case 'Deactivated':
        return 'text-red-600'
      default:
        return 'text-gray-600'
    }
  }

  
  const handleRefreshCwclassNameh4w4mr2RunValidation = () => {
    console.log('<RefreshCw className="h-4 w-4 mr-2" />
                Run Validation clicked');
    // TODO: Implement <RefreshCw className="h-4 w-4 mr-2" />
                Run Validation functionality
  };
return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                <Shield className="h-8 w-8 text-purple-600" />
                Account Validation & Audit Trail
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                📊 Financial Management &gt; 🛡️ Validation &amp; Audit &gt; 📋 Compliance &amp; History
              </p>
            </div>
            <div className="flex gap-2 items-center">
              <Button variant="outline" onClick={() => setShowValidationReport(true)}>
                <FileText className="h-4 w-4 mr-2" />
                Validation Report
              </Button>
              <Button variant="outline" onClick={() => setShowExport(true)}>
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              <ButtonclassName="bg-purple-600 hover:bg-purple-700 text-white" onClick={handleRefreshCwclassNameh4w4mr2RunValidation}>
                <RefreshCw className="h-4 w-4 mr-2" />
                Run Validation
              </Button>
            </div>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="validation">Validation Rules</TabsTrigger>
            <TabsTrigger value="audit">Audit Trail</TabsTrigger>
            <TabsTrigger value="compliance">Compliance</TabsTrigger>
          </TabsList>

          {/* Validation Rules Tab */}
          <TabsContent value="validation" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5 text-purple-600" />
                  Account Validation Rules
                </CardTitle>
                <CardDescription>
                  Validate account structure, relationships, and compliance
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center mb-4">
            <div className="flex gap-2 items-center">
                      <Select value={validationFilters.ruleType} onValueChange={(value) => setValidationFilters({...validationFilters, ruleType: value})}>
                        <SelectTrigger className="w-40">
                          <SelectValue placeholder="Rule Type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Rules</SelectItem>
                          <SelectItem value="code">Code</SelectItem>
                          <SelectItem value="name">Name</SelectItem>
                          <SelectItem value="hierarchy">Hierarchy</SelectItem>
                          <SelectItem value="balance">Balance</SelectItem>
                          <SelectItem value="gst">GST</SelectItem>
                        </SelectContent>
                      </Select>
                      
                      <Select value={validationFilters.status} onValueChange={(value) => setValidationFilters({...validationFilters, status: value})}>
                        <SelectTrigger className="w-40">
                          <SelectValue placeholder="Status" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Status</SelectItem>
                          <SelectItem value="passed">Passed</SelectItem>
                          <SelectItem value="warning">Warning</SelectItem>
                          <SelectItem value="failed">Failed</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex gap-2 items-center">
              <Button variant="outline">
                        <RefreshCw className="h-4 w-4 mr-2" />
                        Validate All
                      </Button>
                      <Button variant="outline">
                        <FileText className="h-4 w-4 mr-2" />
                        Generate Report
                      </Button>
                      <Button variant="outline">
                        <RefreshCw className="h-4 w-4 mr-2" />
                        Reset
                      </Button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">
                        {validationResults.filter(r => r.status === 'Passed').length}
                      </div>
                      <div className="text-sm text-gray-600">Passed</div>
                    </div>
                    <div className="text-center p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-yellow-600">
                        {validationResults.filter(r => r.status === 'Warning').length}
                      </div>
                      <div className="text-sm text-gray-600">Warnings</div>
                    </div>
                    <div className="text-center p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-red-600">
                        {validationResults.filter(r => r.status === 'Failed').length}
                      </div>
                      <div className="text-sm text-gray-600">Failed</div>
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-3 px-4 font-semibold">Account Code</th>
                          <th className="text-left py-3 px-4 font-semibold">Account Name</th>
                          <th className="text-left py-3 px-4 font-semibold">Type</th>
                          <th className="text-left py-3 px-4 font-semibold">Status</th>
                          <th className="text-left py-3 px-4 font-semibold">Issues</th>
                          <th className="text-left py-3 px-4 font-semibold">Last Checked</th>
                          <th className="text-left py-3 px-4 font-semibold">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {validationResults.map((result, index) => (
                          <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                            <td className="py-3 px-4 font-mono text-sm">{result.code}</td>
                            <td className="py-3 px-4">{result.name}</td>
                            <td className="py-3 px-4">
                              <span className={`font-medium ${getAccountTypeColor(result.type)}`}>
                                {result.type}
                              </span>
                            </td>
                            <td className="py-3 px-4">
                              <div className="flex items-center gap-2">
                                {getStatusIcon(result.status)}
                                {getStatusBadge(result.status)}
                              </div>
                            </td>
                            <td className="py-3 px-4 text-sm text-gray-600">{result.issues}</td>
                            <td className="py-3 px-4 text-sm text-gray-500">{result.lastChecked}</td>
                            <td className="py-3 px-4">
                              <div className="flex gap-2 items-center">
              <Button variant="ghost" size="sm">
                                  <Eye className="h-4 w-4" />
                                </Button>
                                <Button variant="ghost" size="sm">
                                  <Edit className="h-4 w-4" />
                                </Button>
                                <Button variant="ghost" size="sm">
                                  <RefreshCw className="h-4 w-4" />
                                </Button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Audit Trail Tab */}
          <TabsContent value="audit" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <History className="h-5 w-5 text-blue-600" />
                  Account Audit Trail
                </CardTitle>
                <CardDescription>
                  Complete history of all account changes and activities
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center mb-4">
            <div className="flex gap-2 items-center">
                      <Input
                        type="date"
                        value={auditFilters.dateRange}
                        onChange={(e) => setAuditFilters({...auditFilters, dateRange: e.target.value})}
                        className="w-40"
                      />
                      <Input
                        type="date"
                        value={auditFilters.endDate}
                        onChange={(e) => setAuditFilters({...auditFilters, endDate: e.target.value})}
                        className="w-40"
                      />
                      <Select value={auditFilters.user} onValueChange={(value) => setAuditFilters({...auditFilters, user: value})}>
                        <SelectTrigger className="w-40">
                          <SelectValue placeholder="User" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Users</SelectItem>
                          <SelectItem value="john">John Doe</SelectItem>
                          <SelectItem value="jane">Jane Smith</SelectItem>
                          <SelectItem value="admin">Admin</SelectItem>
                        </SelectContent>
                      </Select>
                      <Select value={auditFilters.action} onValueChange={(value) => setAuditFilters({...auditFilters, action: value})}>
                        <SelectTrigger className="w-40">
                          <SelectValue placeholder="Action" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Actions</SelectItem>
                          <SelectItem value="created">Created</SelectItem>
                          <SelectItem value="updated">Updated</SelectItem>
                          <SelectItem value="deleted">Deleted</SelectItem>
                          <SelectItem value="activated">Activated</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex gap-2 items-center">
              <Button variant="outline">
                        <Search className="h-4 w-4 mr-2" />
                        Search
                      </Button>
                      <Button variant="outline">
                        <RefreshCw className="h-4 w-4 mr-2" />
                        Reset
                      </Button>
                      <Button variant="outline">
                        <Download className="h-4 w-4 mr-2" />
                        Export Audit
                      </Button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                    <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">
                        {auditTrail.length}
                      </div>
                      <div className="text-sm text-gray-600">Total Activities</div>
                    </div>
                    <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">
                        {auditTrail.filter(a => a.action === 'Created').length}
                      </div>
                      <div className="text-sm text-gray-600">Created</div>
                    </div>
                    <div className="text-center p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-yellow-600">
                        {auditTrail.filter(a => a.action === 'Updated').length}
                      </div>
                      <div className="text-sm text-gray-600">Updated</div>
                    </div>
                    <div className="text-center p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-red-600">
                        {auditTrail.filter(a => a.action === 'Deleted').length}
                      </div>
                      <div className="text-sm text-gray-600">Deleted</div>
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-3 px-4 font-semibold">Date/Time</th>
                          <th className="text-left py-3 px-4 font-semibold">User</th>
                          <th className="text-left py-3 px-4 font-semibold">Action</th>
                          <th className="text-left py-3 px-4 font-semibold">Account</th>
                          <th className="text-left py-3 px-4 font-semibold">Details</th>
                          <th className="text-left py-3 px-4 font-semibold">IP Address</th>
                          <th className="text-left py-3 px-4 font-semibold">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {auditTrail.map((item, index) => (
                          <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                            <td className="py-3 px-4 font-mono text-sm">{item.date}</td>
                            <td className="py-3 px-4">
                              <div className="flex items-center gap-2">
                                <User className="h-4 w-4 text-gray-500" />
                                {item.user}
                              </div>
                            </td>
                            <td className="py-3 px-4">
                              <div className="flex items-center gap-2">
                                {getActionIcon(item.action)}
                                <span className={`font-medium ${getActionColor(item.action)}`}>
                                  {item.action}
                                </span>
                              </div>
                            </td>
                            <td className="py-3 px-4 font-medium">{item.account}</td>
                            <td className="py-3 px-4 text-sm text-gray-600">{item.details}</td>
                            <td className="py-3 px-4 font-mono text-sm text-gray-500">{item.ip}</td>
                            <td className="py-3 px-4">
                              <div className="flex gap-2 items-center">
              <Button variant="ghost" size="sm">
                                  <Eye className="h-4 w-4" />
                                </Button>
                                <Button variant="ghost" size="sm">
                                  <Download className="h-4 w-4" />
                                </Button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Compliance Tab */}
          <TabsContent value="compliance" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  Compliance Checks
                </CardTitle>
                <CardDescription>
                  Verify compliance with accounting standards and regulations
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">
                        {complianceChecks.filter(c => c.status === 'Passed').length}
                      </div>
                      <div className="text-sm text-gray-600">Passed Checks</div>
                    </div>
                    <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">
                        {complianceChecks.length}
                      </div>
                      <div className="text-sm text-gray-600">Total Checks</div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {complianceChecks.map((check, index) => (
                      <div key={index} className="flex items-start gap-3 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                        <div className="flex-1">
                          <div className="font-medium text-gray-900 dark:text-white">{check.check}</div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">{check.description}</div>
                        </div>
                        <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                          {check.status}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Validation Report Dialog */}
        <Dialog open={showValidationReport} onOpenChange={setShowValidationReport}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-purple-600" />
                Validation Report
              </DialogTitle>
              <DialogDescription>
                Detailed validation report with all checks and results
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">
                    {validationResults.filter(r => r.status === 'Passed').length}
                  </div>
                  <div className="text-sm text-gray-600">Passed</div>
                </div>
                <div className="text-center p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                  <div className="text-2xl font-bold text-yellow-600">
                    {validationResults.filter(r => r.status === 'Warning').length}
                  </div>
                  <div className="text-sm text-gray-600">Warnings</div>
                </div>
                <div className="text-center p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                  <div className="text-2xl font-bold text-red-600">
                    {validationResults.filter(r => r.status === 'Failed').length}
                  </div>
                  <div className="text-sm text-gray-600">Failed</div>
                </div>
              </div>
              
              <div className="space-y-3">
                <h4 className="font-semibold">Validation Summary</h4>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Total Accounts Validated:</span>
                    <span className="font-semibold">{validationResults.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Passed:</span>
                    <span className="font-semibold text-green-600">
                      {validationResults.filter(r => r.status === 'Passed').length}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Warnings:</span>
                    <span className="font-semibold text-yellow-600">
                      {validationResults.filter(r => r.status === 'Warning').length}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Failed:</span>
                    <span className="font-semibold text-red-600">
                      {validationResults.filter(r => r.status === 'Failed').length}
                    </span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowValidationReport(false)}>
                Close
              </Button>
              <Button>
                <Download className="h-4 w-4 mr-2" />
                Export Report
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Export Dialog */}
        <Dialog open={showExport} onOpenChange={setShowExport}>
          <DialogContent className="max-w-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Download className="h-5 w-5 text-purple-600" />
                Export Data
              </DialogTitle>
              <DialogDescription>
                Choose export format and options for validation and audit data
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div>
                <Label htmlFor="exportFormat">Export Format</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select format" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="excel">Excel (.xlsx)</SelectItem>
                    <SelectItem value="pdf">PDF (.pdf)</SelectItem>
                    <SelectItem value="csv">CSV (.csv)</SelectItem>
                    <SelectItem value="json">JSON (.json)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label>Export Options</Label>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeValidation" defaultChecked />
                    <Label htmlFor="includeValidation">Include Validation Results</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeAudit" defaultChecked />
                    <Label htmlFor="includeAudit">Include Audit Trail</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeCompliance" defaultChecked />
                    <Label htmlFor="includeCompliance">Include Compliance Checks</Label>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowExport(false)}>
                Cancel
              </Button>
              <Button>
                <Download className="h-4 w-4 mr-2" />
                Export Data
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}

            </div>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="validation">Validation Rules</TabsTrigger>
            <TabsTrigger value="audit">Audit Trail</TabsTrigger>
            <TabsTrigger value="compliance">Compliance</TabsTrigger>
          </TabsList>

          {/* Validation Rules Tab */}
          <TabsContent value="validation" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5 text-purple-600" />
                  Account Validation Rules
                </CardTitle>
                <CardDescription>
                  Validate account structure, relationships, and compliance
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center mb-4">
            <div className="flex gap-2 items-center">
                      <Select value={validationFilters.ruleType} onValueChange={(value) => setValidationFilters({...validationFilters, ruleType: value})}>
                        <SelectTrigger className="w-40">
                          <SelectValue placeholder="Rule Type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Rules</SelectItem>
                          <SelectItem value="code">Code</SelectItem>
                          <SelectItem value="name">Name</SelectItem>
                          <SelectItem value="hierarchy">Hierarchy</SelectItem>
                          <SelectItem value="balance">Balance</SelectItem>
                          <SelectItem value="gst">GST</SelectItem>
                        </SelectContent>
                      </Select>
                      
                      <Select value={validationFilters.status} onValueChange={(value) => setValidationFilters({...validationFilters, status: value})}>
                        <SelectTrigger className="w-40">
                          <SelectValue placeholder="Status" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Status</SelectItem>
                          <SelectItem value="passed">Passed</SelectItem>
                          <SelectItem value="warning">Warning</SelectItem>
                          <SelectItem value="failed">Failed</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex gap-2 items-center">
              'use client'

import { useState } from 'react'
import { 
  Shield, 
  Download, 
  FileText, 
  RefreshCw, 
  Calendar,
  Building,
  DollarSign,
  CheckCircle,
  AlertCircle,
  XCircle,
  TrendingUp,
  TrendingDown,
  Eye,
  Settings,
  Filter,
  Search,
  IndianRupee,
  Calculator,
  PieChart,
  Target,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  MoreHorizontal,
  Copy,
  Move,
  RotateCcw,
  CheckSquare,
  Square,
  PlusCircle,
  MinusCircle,
  BookOpen,
  FileSpreadsheet,
  Mail,
  Hash,
  Percent,
  Building2,
  Car,
  Laptop,
  Briefcase,
  Users,
  ShoppingCart,
  Wrench,
  Truck,
  CreditCard,
  PiggyBank,
  Landmark,
  Coins,
  Package,
  Receipt,
  BarChart3,
  LineChart,
  Activity,
  Zap,
  Award,
  Star,
  Plus,
  Edit,
  Trash2,
  Save,
  Database,
  Globe,
  Lock,
  Unlock,
  Key,
  Tag,
  FileCheck,
  FileX,
  AlertTriangle,
  Info,
  HelpCircle,
  FolderOpen,
  File,
  Archive,
  Clock,
  CheckCircle2,
  XCircle2,
  Loader2,
  User,
  UserCheck,
  UserX,
  History,
  Timeline,
  Calendar as CalendarIcon,
  Clock3,
  Timer,
  Stopwatch,
  Hourglass,
  Play,
  Pause,
  Square as SquareIcon,
  Circle,
  Triangle,
  Hexagon,
  Octagon,
  Pentagon,
  Diamond,
  Heart,
  Star as StarIcon,
  Moon,
  Sun,
  Cloud,
  CloudRain,
  CloudSnow,
  CloudLightning,
  CloudDrizzle,
  CloudFog,
  CloudHail,
  CloudSleet,
  CloudSun,
  CloudMoon,
  CloudSunRain,
  CloudMoonRain,
  CloudSnow,
  CloudLightning,
  CloudDrizzle,
  CloudFog,
  CloudHail,
  CloudSleet,
  CloudSun,
  CloudMoon,
  CloudSunRain,
  CloudMoonRain
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'

export default function AccountValidation() {
  const [activeTab, setActiveTab] = useState('validation')
  const [showValidationReport, setShowValidationReport] = useState(false)
  const [showAuditDetails, setShowAuditDetails] = useState(false)
  const [showExport, setShowExport] = useState(false)

  const [validationFilters, setValidationFilters] = useState({
    ruleType: 'all',
    status: 'all',
    dateRange: 'all'
  })

  const [auditFilters, setAuditFilters] = useState({
    dateRange: '2024-01-01',
    endDate: '2024-12-31',
    user: 'all',
    action: 'all',
    account: 'all'
  })

  // Validation Results Data
  const validationResults = [
    { code: '1001', name: 'Cash in Hand', type: 'ASSETS', status: 'Passed', issues: 'None', lastChecked: '2024-03-20 14:30' },
    { code: '1002', name: 'HDFC Bank', type: 'ASSETS', status: 'Passed', issues: 'None', lastChecked: '2024-03-20 14:30' },
    { code: '1003', name: 'SBI Bank', type: 'ASSETS', status: 'Warning', issues: 'Missing HSN code', lastChecked: '2024-03-20 14:30' },
    { code: '1010', name: 'Inventory', type: 'ASSETS', status: 'Passed', issues: 'None', lastChecked: '2024-03-20 14:30' },
    { code: '1020', name: 'Accounts Receivable', type: 'ASSETS', status: 'Failed', issues: 'Invalid parent account', lastChecked: '2024-03-20 14:30' },
    { code: '2001', name: 'Accounts Payable', type: 'LIABILITIES', status: 'Passed', issues: 'None', lastChecked: '2024-03-20 14:30' },
    { code: '3001', name: 'Owner\'s Equity', type: 'EQUITY', status: 'Passed', issues: 'None', lastChecked: '2024-03-20 14:30' },
    { code: '4001', name: 'Sales Revenue', type: 'REVENUE', status: 'Warning', issues: 'Missing GST rate', lastChecked: '2024-03-20 14:30' },
    { code: '5001', name: 'Operating Expenses', type: 'EXPENSES', status: 'Failed', issues: 'Duplicate account code', lastChecked: '2024-03-20 14:30' }
  ]

  // Audit Trail Data
  const auditTrail = [
    { date: '2024-03-20 14:30', user: 'John Doe', action: 'Updated', account: 'Cash in Hand', details: 'Balance: ₹12,34,567', ip: '192.168.1.100' },
    { date: '2024-03-20 14:25', user: 'Jane Smith', action: 'Created', account: 'New Bank Account', details: 'HDFC Bank Account', ip: '192.168.1.101' },
    { date: '2024-03-20 14:20', user: 'Admin', action: 'Activated', account: 'Inventory', details: 'Status: Active', ip: '192.168.1.102' },
    { date: '2024-03-20 14:15', user: 'John Doe', action: 'Updated', account: 'Sales Revenue', details: 'GST Rate: 18%', ip: '192.168.1.100' },
    { date: '2024-03-20 14:10', user: 'Jane Smith', action: 'Deleted', account: 'Old Account', details: 'Account Removed', ip: '192.168.1.101' },
    { date: '2024-03-20 14:05', user: 'Admin', action: 'Created', account: 'New Expense', details: 'Operating Expenses', ip: '192.168.1.102' },
    { date: '2024-03-20 14:00', user: 'John Doe', action: 'Updated', account: 'Accounts Payable', details: 'Balance: ₹34,56,789', ip: '192.168.1.100' },
    { date: '2024-03-19 16:30', user: 'Jane Smith', action: 'Created', account: 'New Revenue', details: 'Service Revenue', ip: '192.168.1.101' },
    { date: '2024-03-19 16:25', user: 'Admin', action: 'Updated', account: 'Owner\'s Equity', details: 'Balance: ₹1,00,00,000', ip: '192.168.1.102' },
    { date: '2024-03-19 16:20', user: 'John Doe', action: 'Activated', account: 'Fixed Assets', details: 'Status: Active', ip: '192.168.1.100' }
  ]

  // Compliance Checks Data
  const complianceChecks = [
    { check: 'Chart of Accounts Structure Valid', status: 'Passed', description: 'All accounts follow proper hierarchy rules' },
    { check: 'Account Codes Follow Standard Format', status: 'Passed', description: 'All account codes are properly formatted' },
    { check: 'Parent-Child Relationships Valid', status: 'Passed', description: 'No circular references or invalid relationships' },
    { check: 'Account Types Properly Classified', status: 'Passed', description: 'All accounts have correct type assignments' },
    { check: 'GST Configuration Complete', status: 'Passed', description: 'All applicable accounts have GST settings' },
    { check: 'Opening Balances Balanced', status: 'Passed', description: 'All opening balances are properly recorded' },
    { check: 'Trial Balance Matches', status: 'Passed', description: 'Trial balance is properly balanced' },
    { check: 'Balance Sheet Balances', status: 'Passed', description: 'Balance sheet totals are correct' },
    { check: 'P&L Statement Complete', status: 'Passed', description: 'Profit & Loss statement is complete' },
    { check: 'All Required Fields Populated', status: 'Passed', description: 'All mandatory fields are filled' }
  ]

  // Helper functions
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount)
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Passed':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Passed</Badge>
      case 'Warning':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Warning</Badge>
      case 'Failed':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Failed</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Passed':
        return <CheckCircle className="h-5 w-5 text-green-600" />
      case 'Warning':
        return <AlertTriangle className="h-5 w-5 text-yellow-600" />
      case 'Failed':
        return <XCircle className="h-5 w-5 text-red-600" />
      default:
        return <Circle className="h-5 w-5 text-gray-600" />
    }
  }

  const getAccountTypeColor = (type: string) => {
    switch (type) {
      case 'ASSETS': return 'text-blue-600'
      case 'LIABILITIES': return 'text-red-600'
      case 'EQUITY': return 'text-green-600'
      case 'REVENUE': return 'text-purple-600'
      case 'EXPENSES': return 'text-orange-600'
      default: return 'text-gray-600'
    }
  }

  const getActionIcon = (action: string) => {
    switch (action) {
      case 'Created':
        return <Plus className="h-4 w-4 text-green-600" />
      case 'Updated':
        return <Edit className="h-4 w-4 text-blue-600" />
      case 'Deleted':
        return <Trash2 className="h-4 w-4 text-red-600" />
      case 'Activated':
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case 'Deactivated':
        return <XCircle className="h-4 w-4 text-red-600" />
      default:
        return <Activity className="h-4 w-4 text-gray-600" />
    }
  }

  const getActionColor = (action: string) => {
    switch (action) {
      case 'Created':
        return 'text-green-600'
      case 'Updated':
        return 'text-blue-600'
      case 'Deleted':
        return 'text-red-600'
      case 'Activated':
        return 'text-green-600'
      case 'Deactivated':
        return 'text-red-600'
      default:
        return 'text-gray-600'
    }
  }

  
  const handleRefreshCwclassNameh4w4mr2ValidateAll = () => {
    console.log('<RefreshCw className="h-4 w-4 mr-2" />
                        Validate All clicked');
    // TODO: Implement <RefreshCw className="h-4 w-4 mr-2" />
                        Validate All functionality
  };
return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                <Shield className="h-8 w-8 text-purple-600" />
                Account Validation & Audit Trail
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                📊 Financial Management &gt; 🛡️ Validation &amp; Audit &gt; 📋 Compliance &amp; History
              </p>
            </div>
            <div className="flex gap-2 items-center">
              <Button variant="outline" onClick={() => setShowValidationReport(true)}>
                <FileText className="h-4 w-4 mr-2" />
                Validation Report
              </Button>
              <Button variant="outline" onClick={() => setShowExport(true)}>
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              <Button className="bg-purple-600 hover:bg-purple-700 text-white">
                <RefreshCw className="h-4 w-4 mr-2" />
                Run Validation
              </Button>
            </div>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="validation">Validation Rules</TabsTrigger>
            <TabsTrigger value="audit">Audit Trail</TabsTrigger>
            <TabsTrigger value="compliance">Compliance</TabsTrigger>
          </TabsList>

          {/* Validation Rules Tab */}
          <TabsContent value="validation" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5 text-purple-600" />
                  Account Validation Rules
                </CardTitle>
                <CardDescription>
                  Validate account structure, relationships, and compliance
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center mb-4">
            <div className="flex gap-2 items-center">
                      <Select value={validationFilters.ruleType} onValueChange={(value) => setValidationFilters({...validationFilters, ruleType: value})}>
                        <SelectTrigger className="w-40">
                          <SelectValue placeholder="Rule Type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Rules</SelectItem>
                          <SelectItem value="code">Code</SelectItem>
                          <SelectItem value="name">Name</SelectItem>
                          <SelectItem value="hierarchy">Hierarchy</SelectItem>
                          <SelectItem value="balance">Balance</SelectItem>
                          <SelectItem value="gst">GST</SelectItem>
                        </SelectContent>
                      </Select>
                      
                      <Select value={validationFilters.status} onValueChange={(value) => setValidationFilters({...validationFilters, status: value})}>
                        <SelectTrigger className="w-40">
                          <SelectValue placeholder="Status" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Status</SelectItem>
                          <SelectItem value="passed">Passed</SelectItem>
                          <SelectItem value="warning">Warning</SelectItem>
                          <SelectItem value="failed">Failed</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex gap-2 items-center">
              <Buttonvariant="outline" onClick={handleRefreshCwclassNameh4w4mr2ValidateAll}>
                        <RefreshCw className="h-4 w-4 mr-2" />
                        Validate All
                      </Button>
                      <Button variant="outline">
                        <FileText className="h-4 w-4 mr-2" />
                        Generate Report
                      </Button>
                      <Button variant="outline">
                        <RefreshCw className="h-4 w-4 mr-2" />
                        Reset
                      </Button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">
                        {validationResults.filter(r => r.status === 'Passed').length}
                      </div>
                      <div className="text-sm text-gray-600">Passed</div>
                    </div>
                    <div className="text-center p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-yellow-600">
                        {validationResults.filter(r => r.status === 'Warning').length}
                      </div>
                      <div className="text-sm text-gray-600">Warnings</div>
                    </div>
                    <div className="text-center p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-red-600">
                        {validationResults.filter(r => r.status === 'Failed').length}
                      </div>
                      <div className="text-sm text-gray-600">Failed</div>
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-3 px-4 font-semibold">Account Code</th>
                          <th className="text-left py-3 px-4 font-semibold">Account Name</th>
                          <th className="text-left py-3 px-4 font-semibold">Type</th>
                          <th className="text-left py-3 px-4 font-semibold">Status</th>
                          <th className="text-left py-3 px-4 font-semibold">Issues</th>
                          <th className="text-left py-3 px-4 font-semibold">Last Checked</th>
                          <th className="text-left py-3 px-4 font-semibold">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {validationResults.map((result, index) => (
                          <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                            <td className="py-3 px-4 font-mono text-sm">{result.code}</td>
                            <td className="py-3 px-4">{result.name}</td>
                            <td className="py-3 px-4">
                              <span className={`font-medium ${getAccountTypeColor(result.type)}`}>
                                {result.type}
                              </span>
                            </td>
                            <td className="py-3 px-4">
                              <div className="flex items-center gap-2">
                                {getStatusIcon(result.status)}
                                {getStatusBadge(result.status)}
                              </div>
                            </td>
                            <td className="py-3 px-4 text-sm text-gray-600">{result.issues}</td>
                            <td className="py-3 px-4 text-sm text-gray-500">{result.lastChecked}</td>
                            <td className="py-3 px-4">
                              <div className="flex gap-2 items-center">
              <Button variant="ghost" size="sm">
                                  <Eye className="h-4 w-4" />
                                </Button>
                                <Button variant="ghost" size="sm">
                                  <Edit className="h-4 w-4" />
                                </Button>
                                <Button variant="ghost" size="sm">
                                  <RefreshCw className="h-4 w-4" />
                                </Button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Audit Trail Tab */}
          <TabsContent value="audit" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <History className="h-5 w-5 text-blue-600" />
                  Account Audit Trail
                </CardTitle>
                <CardDescription>
                  Complete history of all account changes and activities
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center mb-4">
            <div className="flex gap-2 items-center">
                      <Input
                        type="date"
                        value={auditFilters.dateRange}
                        onChange={(e) => setAuditFilters({...auditFilters, dateRange: e.target.value})}
                        className="w-40"
                      />
                      <Input
                        type="date"
                        value={auditFilters.endDate}
                        onChange={(e) => setAuditFilters({...auditFilters, endDate: e.target.value})}
                        className="w-40"
                      />
                      <Select value={auditFilters.user} onValueChange={(value) => setAuditFilters({...auditFilters, user: value})}>
                        <SelectTrigger className="w-40">
                          <SelectValue placeholder="User" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Users</SelectItem>
                          <SelectItem value="john">John Doe</SelectItem>
                          <SelectItem value="jane">Jane Smith</SelectItem>
                          <SelectItem value="admin">Admin</SelectItem>
                        </SelectContent>
                      </Select>
                      <Select value={auditFilters.action} onValueChange={(value) => setAuditFilters({...auditFilters, action: value})}>
                        <SelectTrigger className="w-40">
                          <SelectValue placeholder="Action" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Actions</SelectItem>
                          <SelectItem value="created">Created</SelectItem>
                          <SelectItem value="updated">Updated</SelectItem>
                          <SelectItem value="deleted">Deleted</SelectItem>
                          <SelectItem value="activated">Activated</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex gap-2 items-center">
              <Button variant="outline">
                        <Search className="h-4 w-4 mr-2" />
                        Search
                      </Button>
                      <Button variant="outline">
                        <RefreshCw className="h-4 w-4 mr-2" />
                        Reset
                      </Button>
                      <Button variant="outline">
                        <Download className="h-4 w-4 mr-2" />
                        Export Audit
                      </Button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                    <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">
                        {auditTrail.length}
                      </div>
                      <div className="text-sm text-gray-600">Total Activities</div>
                    </div>
                    <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">
                        {auditTrail.filter(a => a.action === 'Created').length}
                      </div>
                      <div className="text-sm text-gray-600">Created</div>
                    </div>
                    <div className="text-center p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-yellow-600">
                        {auditTrail.filter(a => a.action === 'Updated').length}
                      </div>
                      <div className="text-sm text-gray-600">Updated</div>
                    </div>
                    <div className="text-center p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-red-600">
                        {auditTrail.filter(a => a.action === 'Deleted').length}
                      </div>
                      <div className="text-sm text-gray-600">Deleted</div>
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-3 px-4 font-semibold">Date/Time</th>
                          <th className="text-left py-3 px-4 font-semibold">User</th>
                          <th className="text-left py-3 px-4 font-semibold">Action</th>
                          <th className="text-left py-3 px-4 font-semibold">Account</th>
                          <th className="text-left py-3 px-4 font-semibold">Details</th>
                          <th className="text-left py-3 px-4 font-semibold">IP Address</th>
                          <th className="text-left py-3 px-4 font-semibold">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {auditTrail.map((item, index) => (
                          <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                            <td className="py-3 px-4 font-mono text-sm">{item.date}</td>
                            <td className="py-3 px-4">
                              <div className="flex items-center gap-2">
                                <User className="h-4 w-4 text-gray-500" />
                                {item.user}
                              </div>
                            </td>
                            <td className="py-3 px-4">
                              <div className="flex items-center gap-2">
                                {getActionIcon(item.action)}
                                <span className={`font-medium ${getActionColor(item.action)}`}>
                                  {item.action}
                                </span>
                              </div>
                            </td>
                            <td className="py-3 px-4 font-medium">{item.account}</td>
                            <td className="py-3 px-4 text-sm text-gray-600">{item.details}</td>
                            <td className="py-3 px-4 font-mono text-sm text-gray-500">{item.ip}</td>
                            <td className="py-3 px-4">
                              <div className="flex gap-2 items-center">
              <Button variant="ghost" size="sm">
                                  <Eye className="h-4 w-4" />
                                </Button>
                                <Button variant="ghost" size="sm">
                                  <Download className="h-4 w-4" />
                                </Button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Compliance Tab */}
          <TabsContent value="compliance" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  Compliance Checks
                </CardTitle>
                <CardDescription>
                  Verify compliance with accounting standards and regulations
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">
                        {complianceChecks.filter(c => c.status === 'Passed').length}
                      </div>
                      <div className="text-sm text-gray-600">Passed Checks</div>
                    </div>
                    <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">
                        {complianceChecks.length}
                      </div>
                      <div className="text-sm text-gray-600">Total Checks</div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {complianceChecks.map((check, index) => (
                      <div key={index} className="flex items-start gap-3 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                        <div className="flex-1">
                          <div className="font-medium text-gray-900 dark:text-white">{check.check}</div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">{check.description}</div>
                        </div>
                        <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                          {check.status}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Validation Report Dialog */}
        <Dialog open={showValidationReport} onOpenChange={setShowValidationReport}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-purple-600" />
                Validation Report
              </DialogTitle>
              <DialogDescription>
                Detailed validation report with all checks and results
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">
                    {validationResults.filter(r => r.status === 'Passed').length}
                  </div>
                  <div className="text-sm text-gray-600">Passed</div>
                </div>
                <div className="text-center p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                  <div className="text-2xl font-bold text-yellow-600">
                    {validationResults.filter(r => r.status === 'Warning').length}
                  </div>
                  <div className="text-sm text-gray-600">Warnings</div>
                </div>
                <div className="text-center p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                  <div className="text-2xl font-bold text-red-600">
                    {validationResults.filter(r => r.status === 'Failed').length}
                  </div>
                  <div className="text-sm text-gray-600">Failed</div>
                </div>
              </div>
              
              <div className="space-y-3">
                <h4 className="font-semibold">Validation Summary</h4>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Total Accounts Validated:</span>
                    <span className="font-semibold">{validationResults.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Passed:</span>
                    <span className="font-semibold text-green-600">
                      {validationResults.filter(r => r.status === 'Passed').length}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Warnings:</span>
                    <span className="font-semibold text-yellow-600">
                      {validationResults.filter(r => r.status === 'Warning').length}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Failed:</span>
                    <span className="font-semibold text-red-600">
                      {validationResults.filter(r => r.status === 'Failed').length}
                    </span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowValidationReport(false)}>
                Close
              </Button>
              <Button>
                <Download className="h-4 w-4 mr-2" />
                Export Report
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Export Dialog */}
        <Dialog open={showExport} onOpenChange={setShowExport}>
          <DialogContent className="max-w-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Download className="h-5 w-5 text-purple-600" />
                Export Data
              </DialogTitle>
              <DialogDescription>
                Choose export format and options for validation and audit data
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div>
                <Label htmlFor="exportFormat">Export Format</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select format" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="excel">Excel (.xlsx)</SelectItem>
                    <SelectItem value="pdf">PDF (.pdf)</SelectItem>
                    <SelectItem value="csv">CSV (.csv)</SelectItem>
                    <SelectItem value="json">JSON (.json)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label>Export Options</Label>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeValidation" defaultChecked />
                    <Label htmlFor="includeValidation">Include Validation Results</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeAudit" defaultChecked />
                    <Label htmlFor="includeAudit">Include Audit Trail</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeCompliance" defaultChecked />
                    <Label htmlFor="includeCompliance">Include Compliance Checks</Label>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowExport(false)}>
                Cancel
              </Button>
              <Button>
                <Download className="h-4 w-4 mr-2" />
                Export Data
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}

                      'use client'

import { useState } from 'react'
import { 
  Shield, 
  Download, 
  FileText, 
  RefreshCw, 
  Calendar,
  Building,
  DollarSign,
  CheckCircle,
  AlertCircle,
  XCircle,
  TrendingUp,
  TrendingDown,
  Eye,
  Settings,
  Filter,
  Search,
  IndianRupee,
  Calculator,
  PieChart,
  Target,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  MoreHorizontal,
  Copy,
  Move,
  RotateCcw,
  CheckSquare,
  Square,
  PlusCircle,
  MinusCircle,
  BookOpen,
  FileSpreadsheet,
  Mail,
  Hash,
  Percent,
  Building2,
  Car,
  Laptop,
  Briefcase,
  Users,
  ShoppingCart,
  Wrench,
  Truck,
  CreditCard,
  PiggyBank,
  Landmark,
  Coins,
  Package,
  Receipt,
  BarChart3,
  LineChart,
  Activity,
  Zap,
  Award,
  Star,
  Plus,
  Edit,
  Trash2,
  Save,
  Database,
  Globe,
  Lock,
  Unlock,
  Key,
  Tag,
  FileCheck,
  FileX,
  AlertTriangle,
  Info,
  HelpCircle,
  FolderOpen,
  File,
  Archive,
  Clock,
  CheckCircle2,
  XCircle2,
  Loader2,
  User,
  UserCheck,
  UserX,
  History,
  Timeline,
  Calendar as CalendarIcon,
  Clock3,
  Timer,
  Stopwatch,
  Hourglass,
  Play,
  Pause,
  Square as SquareIcon,
  Circle,
  Triangle,
  Hexagon,
  Octagon,
  Pentagon,
  Diamond,
  Heart,
  Star as StarIcon,
  Moon,
  Sun,
  Cloud,
  CloudRain,
  CloudSnow,
  CloudLightning,
  CloudDrizzle,
  CloudFog,
  CloudHail,
  CloudSleet,
  CloudSun,
  CloudMoon,
  CloudSunRain,
  CloudMoonRain,
  CloudSnow,
  CloudLightning,
  CloudDrizzle,
  CloudFog,
  CloudHail,
  CloudSleet,
  CloudSun,
  CloudMoon,
  CloudSunRain,
  CloudMoonRain
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'

export default function AccountValidation() {
  const [activeTab, setActiveTab] = useState('validation')
  const [showValidationReport, setShowValidationReport] = useState(false)
  const [showAuditDetails, setShowAuditDetails] = useState(false)
  const [showExport, setShowExport] = useState(false)

  const [validationFilters, setValidationFilters] = useState({
    ruleType: 'all',
    status: 'all',
    dateRange: 'all'
  })

  const [auditFilters, setAuditFilters] = useState({
    dateRange: '2024-01-01',
    endDate: '2024-12-31',
    user: 'all',
    action: 'all',
    account: 'all'
  })

  // Validation Results Data
  const validationResults = [
    { code: '1001', name: 'Cash in Hand', type: 'ASSETS', status: 'Passed', issues: 'None', lastChecked: '2024-03-20 14:30' },
    { code: '1002', name: 'HDFC Bank', type: 'ASSETS', status: 'Passed', issues: 'None', lastChecked: '2024-03-20 14:30' },
    { code: '1003', name: 'SBI Bank', type: 'ASSETS', status: 'Warning', issues: 'Missing HSN code', lastChecked: '2024-03-20 14:30' },
    { code: '1010', name: 'Inventory', type: 'ASSETS', status: 'Passed', issues: 'None', lastChecked: '2024-03-20 14:30' },
    { code: '1020', name: 'Accounts Receivable', type: 'ASSETS', status: 'Failed', issues: 'Invalid parent account', lastChecked: '2024-03-20 14:30' },
    { code: '2001', name: 'Accounts Payable', type: 'LIABILITIES', status: 'Passed', issues: 'None', lastChecked: '2024-03-20 14:30' },
    { code: '3001', name: 'Owner\'s Equity', type: 'EQUITY', status: 'Passed', issues: 'None', lastChecked: '2024-03-20 14:30' },
    { code: '4001', name: 'Sales Revenue', type: 'REVENUE', status: 'Warning', issues: 'Missing GST rate', lastChecked: '2024-03-20 14:30' },
    { code: '5001', name: 'Operating Expenses', type: 'EXPENSES', status: 'Failed', issues: 'Duplicate account code', lastChecked: '2024-03-20 14:30' }
  ]

  // Audit Trail Data
  const auditTrail = [
    { date: '2024-03-20 14:30', user: 'John Doe', action: 'Updated', account: 'Cash in Hand', details: 'Balance: ₹12,34,567', ip: '192.168.1.100' },
    { date: '2024-03-20 14:25', user: 'Jane Smith', action: 'Created', account: 'New Bank Account', details: 'HDFC Bank Account', ip: '192.168.1.101' },
    { date: '2024-03-20 14:20', user: 'Admin', action: 'Activated', account: 'Inventory', details: 'Status: Active', ip: '192.168.1.102' },
    { date: '2024-03-20 14:15', user: 'John Doe', action: 'Updated', account: 'Sales Revenue', details: 'GST Rate: 18%', ip: '192.168.1.100' },
    { date: '2024-03-20 14:10', user: 'Jane Smith', action: 'Deleted', account: 'Old Account', details: 'Account Removed', ip: '192.168.1.101' },
    { date: '2024-03-20 14:05', user: 'Admin', action: 'Created', account: 'New Expense', details: 'Operating Expenses', ip: '192.168.1.102' },
    { date: '2024-03-20 14:00', user: 'John Doe', action: 'Updated', account: 'Accounts Payable', details: 'Balance: ₹34,56,789', ip: '192.168.1.100' },
    { date: '2024-03-19 16:30', user: 'Jane Smith', action: 'Created', account: 'New Revenue', details: 'Service Revenue', ip: '192.168.1.101' },
    { date: '2024-03-19 16:25', user: 'Admin', action: 'Updated', account: 'Owner\'s Equity', details: 'Balance: ₹1,00,00,000', ip: '192.168.1.102' },
    { date: '2024-03-19 16:20', user: 'John Doe', action: 'Activated', account: 'Fixed Assets', details: 'Status: Active', ip: '192.168.1.100' }
  ]

  // Compliance Checks Data
  const complianceChecks = [
    { check: 'Chart of Accounts Structure Valid', status: 'Passed', description: 'All accounts follow proper hierarchy rules' },
    { check: 'Account Codes Follow Standard Format', status: 'Passed', description: 'All account codes are properly formatted' },
    { check: 'Parent-Child Relationships Valid', status: 'Passed', description: 'No circular references or invalid relationships' },
    { check: 'Account Types Properly Classified', status: 'Passed', description: 'All accounts have correct type assignments' },
    { check: 'GST Configuration Complete', status: 'Passed', description: 'All applicable accounts have GST settings' },
    { check: 'Opening Balances Balanced', status: 'Passed', description: 'All opening balances are properly recorded' },
    { check: 'Trial Balance Matches', status: 'Passed', description: 'Trial balance is properly balanced' },
    { check: 'Balance Sheet Balances', status: 'Passed', description: 'Balance sheet totals are correct' },
    { check: 'P&L Statement Complete', status: 'Passed', description: 'Profit & Loss statement is complete' },
    { check: 'All Required Fields Populated', status: 'Passed', description: 'All mandatory fields are filled' }
  ]

  // Helper functions
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount)
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Passed':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Passed</Badge>
      case 'Warning':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Warning</Badge>
      case 'Failed':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Failed</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Passed':
        return <CheckCircle className="h-5 w-5 text-green-600" />
      case 'Warning':
        return <AlertTriangle className="h-5 w-5 text-yellow-600" />
      case 'Failed':
        return <XCircle className="h-5 w-5 text-red-600" />
      default:
        return <Circle className="h-5 w-5 text-gray-600" />
    }
  }

  const getAccountTypeColor = (type: string) => {
    switch (type) {
      case 'ASSETS': return 'text-blue-600'
      case 'LIABILITIES': return 'text-red-600'
      case 'EQUITY': return 'text-green-600'
      case 'REVENUE': return 'text-purple-600'
      case 'EXPENSES': return 'text-orange-600'
      default: return 'text-gray-600'
    }
  }

  const getActionIcon = (action: string) => {
    switch (action) {
      case 'Created':
        return <Plus className="h-4 w-4 text-green-600" />
      case 'Updated':
        return <Edit className="h-4 w-4 text-blue-600" />
      case 'Deleted':
        return <Trash2 className="h-4 w-4 text-red-600" />
      case 'Activated':
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case 'Deactivated':
        return <XCircle className="h-4 w-4 text-red-600" />
      default:
        return <Activity className="h-4 w-4 text-gray-600" />
    }
  }

  const getActionColor = (action: string) => {
    switch (action) {
      case 'Created':
        return 'text-green-600'
      case 'Updated':
        return 'text-blue-600'
      case 'Deleted':
        return 'text-red-600'
      case 'Activated':
        return 'text-green-600'
      case 'Deactivated':
        return 'text-red-600'
      default:
        return 'text-gray-600'
    }
  }

  
  const handleFileTextclassNameh4w4mr2GenerateReport = () => {
    console.log('<FileText className="h-4 w-4 mr-2" />
                        Generate Report clicked');
    // TODO: Implement <FileText className="h-4 w-4 mr-2" />
                        Generate Report functionality
  };
return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                <Shield className="h-8 w-8 text-purple-600" />
                Account Validation & Audit Trail
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                📊 Financial Management &gt; 🛡️ Validation &amp; Audit &gt; 📋 Compliance &amp; History
              </p>
            </div>
            <div className="flex gap-2 items-center">
              <Button variant="outline" onClick={() => setShowValidationReport(true)}>
                <FileText className="h-4 w-4 mr-2" />
                Validation Report
              </Button>
              <Button variant="outline" onClick={() => setShowExport(true)}>
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              <Button className="bg-purple-600 hover:bg-purple-700 text-white">
                <RefreshCw className="h-4 w-4 mr-2" />
                Run Validation
              </Button>
            </div>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="validation">Validation Rules</TabsTrigger>
            <TabsTrigger value="audit">Audit Trail</TabsTrigger>
            <TabsTrigger value="compliance">Compliance</TabsTrigger>
          </TabsList>

          {/* Validation Rules Tab */}
          <TabsContent value="validation" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5 text-purple-600" />
                  Account Validation Rules
                </CardTitle>
                <CardDescription>
                  Validate account structure, relationships, and compliance
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center mb-4">
            <div className="flex gap-2 items-center">
                      <Select value={validationFilters.ruleType} onValueChange={(value) => setValidationFilters({...validationFilters, ruleType: value})}>
                        <SelectTrigger className="w-40">
                          <SelectValue placeholder="Rule Type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Rules</SelectItem>
                          <SelectItem value="code">Code</SelectItem>
                          <SelectItem value="name">Name</SelectItem>
                          <SelectItem value="hierarchy">Hierarchy</SelectItem>
                          <SelectItem value="balance">Balance</SelectItem>
                          <SelectItem value="gst">GST</SelectItem>
                        </SelectContent>
                      </Select>
                      
                      <Select value={validationFilters.status} onValueChange={(value) => setValidationFilters({...validationFilters, status: value})}>
                        <SelectTrigger className="w-40">
                          <SelectValue placeholder="Status" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Status</SelectItem>
                          <SelectItem value="passed">Passed</SelectItem>
                          <SelectItem value="warning">Warning</SelectItem>
                          <SelectItem value="failed">Failed</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex gap-2 items-center">
              <Button variant="outline">
                        <RefreshCw className="h-4 w-4 mr-2" />
                        Validate All
                      </Button>
                      <Buttonvariant="outline" onClick={handleFileTextclassNameh4w4mr2GenerateReport}>
                        <FileText className="h-4 w-4 mr-2" />
                        Generate Report
                      </Button>
                      <Button variant="outline">
                        <RefreshCw className="h-4 w-4 mr-2" />
                        Reset
                      </Button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">
                        {validationResults.filter(r => r.status === 'Passed').length}
                      </div>
                      <div className="text-sm text-gray-600">Passed</div>
                    </div>
                    <div className="text-center p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-yellow-600">
                        {validationResults.filter(r => r.status === 'Warning').length}
                      </div>
                      <div className="text-sm text-gray-600">Warnings</div>
                    </div>
                    <div className="text-center p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-red-600">
                        {validationResults.filter(r => r.status === 'Failed').length}
                      </div>
                      <div className="text-sm text-gray-600">Failed</div>
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-3 px-4 font-semibold">Account Code</th>
                          <th className="text-left py-3 px-4 font-semibold">Account Name</th>
                          <th className="text-left py-3 px-4 font-semibold">Type</th>
                          <th className="text-left py-3 px-4 font-semibold">Status</th>
                          <th className="text-left py-3 px-4 font-semibold">Issues</th>
                          <th className="text-left py-3 px-4 font-semibold">Last Checked</th>
                          <th className="text-left py-3 px-4 font-semibold">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {validationResults.map((result, index) => (
                          <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                            <td className="py-3 px-4 font-mono text-sm">{result.code}</td>
                            <td className="py-3 px-4">{result.name}</td>
                            <td className="py-3 px-4">
                              <span className={`font-medium ${getAccountTypeColor(result.type)}`}>
                                {result.type}
                              </span>
                            </td>
                            <td className="py-3 px-4">
                              <div className="flex items-center gap-2">
                                {getStatusIcon(result.status)}
                                {getStatusBadge(result.status)}
                              </div>
                            </td>
                            <td className="py-3 px-4 text-sm text-gray-600">{result.issues}</td>
                            <td className="py-3 px-4 text-sm text-gray-500">{result.lastChecked}</td>
                            <td className="py-3 px-4">
                              <div className="flex gap-2 items-center">
              <Button variant="ghost" size="sm">
                                  <Eye className="h-4 w-4" />
                                </Button>
                                <Button variant="ghost" size="sm">
                                  <Edit className="h-4 w-4" />
                                </Button>
                                <Button variant="ghost" size="sm">
                                  <RefreshCw className="h-4 w-4" />
                                </Button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Audit Trail Tab */}
          <TabsContent value="audit" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <History className="h-5 w-5 text-blue-600" />
                  Account Audit Trail
                </CardTitle>
                <CardDescription>
                  Complete history of all account changes and activities
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center mb-4">
            <div className="flex gap-2 items-center">
                      <Input
                        type="date"
                        value={auditFilters.dateRange}
                        onChange={(e) => setAuditFilters({...auditFilters, dateRange: e.target.value})}
                        className="w-40"
                      />
                      <Input
                        type="date"
                        value={auditFilters.endDate}
                        onChange={(e) => setAuditFilters({...auditFilters, endDate: e.target.value})}
                        className="w-40"
                      />
                      <Select value={auditFilters.user} onValueChange={(value) => setAuditFilters({...auditFilters, user: value})}>
                        <SelectTrigger className="w-40">
                          <SelectValue placeholder="User" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Users</SelectItem>
                          <SelectItem value="john">John Doe</SelectItem>
                          <SelectItem value="jane">Jane Smith</SelectItem>
                          <SelectItem value="admin">Admin</SelectItem>
                        </SelectContent>
                      </Select>
                      <Select value={auditFilters.action} onValueChange={(value) => setAuditFilters({...auditFilters, action: value})}>
                        <SelectTrigger className="w-40">
                          <SelectValue placeholder="Action" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Actions</SelectItem>
                          <SelectItem value="created">Created</SelectItem>
                          <SelectItem value="updated">Updated</SelectItem>
                          <SelectItem value="deleted">Deleted</SelectItem>
                          <SelectItem value="activated">Activated</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex gap-2 items-center">
              <Button variant="outline">
                        <Search className="h-4 w-4 mr-2" />
                        Search
                      </Button>
                      <Button variant="outline">
                        <RefreshCw className="h-4 w-4 mr-2" />
                        Reset
                      </Button>
                      <Button variant="outline">
                        <Download className="h-4 w-4 mr-2" />
                        Export Audit
                      </Button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                    <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">
                        {auditTrail.length}
                      </div>
                      <div className="text-sm text-gray-600">Total Activities</div>
                    </div>
                    <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">
                        {auditTrail.filter(a => a.action === 'Created').length}
                      </div>
                      <div className="text-sm text-gray-600">Created</div>
                    </div>
                    <div className="text-center p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-yellow-600">
                        {auditTrail.filter(a => a.action === 'Updated').length}
                      </div>
                      <div className="text-sm text-gray-600">Updated</div>
                    </div>
                    <div className="text-center p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-red-600">
                        {auditTrail.filter(a => a.action === 'Deleted').length}
                      </div>
                      <div className="text-sm text-gray-600">Deleted</div>
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-3 px-4 font-semibold">Date/Time</th>
                          <th className="text-left py-3 px-4 font-semibold">User</th>
                          <th className="text-left py-3 px-4 font-semibold">Action</th>
                          <th className="text-left py-3 px-4 font-semibold">Account</th>
                          <th className="text-left py-3 px-4 font-semibold">Details</th>
                          <th className="text-left py-3 px-4 font-semibold">IP Address</th>
                          <th className="text-left py-3 px-4 font-semibold">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {auditTrail.map((item, index) => (
                          <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                            <td className="py-3 px-4 font-mono text-sm">{item.date}</td>
                            <td className="py-3 px-4">
                              <div className="flex items-center gap-2">
                                <User className="h-4 w-4 text-gray-500" />
                                {item.user}
                              </div>
                            </td>
                            <td className="py-3 px-4">
                              <div className="flex items-center gap-2">
                                {getActionIcon(item.action)}
                                <span className={`font-medium ${getActionColor(item.action)}`}>
                                  {item.action}
                                </span>
                              </div>
                            </td>
                            <td className="py-3 px-4 font-medium">{item.account}</td>
                            <td className="py-3 px-4 text-sm text-gray-600">{item.details}</td>
                            <td className="py-3 px-4 font-mono text-sm text-gray-500">{item.ip}</td>
                            <td className="py-3 px-4">
                              <div className="flex gap-2 items-center">
              <Button variant="ghost" size="sm">
                                  <Eye className="h-4 w-4" />
                                </Button>
                                <Button variant="ghost" size="sm">
                                  <Download className="h-4 w-4" />
                                </Button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Compliance Tab */}
          <TabsContent value="compliance" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  Compliance Checks
                </CardTitle>
                <CardDescription>
                  Verify compliance with accounting standards and regulations
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">
                        {complianceChecks.filter(c => c.status === 'Passed').length}
                      </div>
                      <div className="text-sm text-gray-600">Passed Checks</div>
                    </div>
                    <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">
                        {complianceChecks.length}
                      </div>
                      <div className="text-sm text-gray-600">Total Checks</div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {complianceChecks.map((check, index) => (
                      <div key={index} className="flex items-start gap-3 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                        <div className="flex-1">
                          <div className="font-medium text-gray-900 dark:text-white">{check.check}</div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">{check.description}</div>
                        </div>
                        <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                          {check.status}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Validation Report Dialog */}
        <Dialog open={showValidationReport} onOpenChange={setShowValidationReport}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-purple-600" />
                Validation Report
              </DialogTitle>
              <DialogDescription>
                Detailed validation report with all checks and results
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">
                    {validationResults.filter(r => r.status === 'Passed').length}
                  </div>
                  <div className="text-sm text-gray-600">Passed</div>
                </div>
                <div className="text-center p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                  <div className="text-2xl font-bold text-yellow-600">
                    {validationResults.filter(r => r.status === 'Warning').length}
                  </div>
                  <div className="text-sm text-gray-600">Warnings</div>
                </div>
                <div className="text-center p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                  <div className="text-2xl font-bold text-red-600">
                    {validationResults.filter(r => r.status === 'Failed').length}
                  </div>
                  <div className="text-sm text-gray-600">Failed</div>
                </div>
              </div>
              
              <div className="space-y-3">
                <h4 className="font-semibold">Validation Summary</h4>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Total Accounts Validated:</span>
                    <span className="font-semibold">{validationResults.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Passed:</span>
                    <span className="font-semibold text-green-600">
                      {validationResults.filter(r => r.status === 'Passed').length}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Warnings:</span>
                    <span className="font-semibold text-yellow-600">
                      {validationResults.filter(r => r.status === 'Warning').length}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Failed:</span>
                    <span className="font-semibold text-red-600">
                      {validationResults.filter(r => r.status === 'Failed').length}
                    </span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowValidationReport(false)}>
                Close
              </Button>
              <Button>
                <Download className="h-4 w-4 mr-2" />
                Export Report
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Export Dialog */}
        <Dialog open={showExport} onOpenChange={setShowExport}>
          <DialogContent className="max-w-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Download className="h-5 w-5 text-purple-600" />
                Export Data
              </DialogTitle>
              <DialogDescription>
                Choose export format and options for validation and audit data
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div>
                <Label htmlFor="exportFormat">Export Format</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select format" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="excel">Excel (.xlsx)</SelectItem>
                    <SelectItem value="pdf">PDF (.pdf)</SelectItem>
                    <SelectItem value="csv">CSV (.csv)</SelectItem>
                    <SelectItem value="json">JSON (.json)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label>Export Options</Label>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeValidation" defaultChecked />
                    <Label htmlFor="includeValidation">Include Validation Results</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeAudit" defaultChecked />
                    <Label htmlFor="includeAudit">Include Audit Trail</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeCompliance" defaultChecked />
                    <Label htmlFor="includeCompliance">Include Compliance Checks</Label>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowExport(false)}>
                Cancel
              </Button>
              <Button>
                <Download className="h-4 w-4 mr-2" />
                Export Data
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}

                      'use client'

import { useState } from 'react'
import { 
  Shield, 
  Download, 
  FileText, 
  RefreshCw, 
  Calendar,
  Building,
  DollarSign,
  CheckCircle,
  AlertCircle,
  XCircle,
  TrendingUp,
  TrendingDown,
  Eye,
  Settings,
  Filter,
  Search,
  IndianRupee,
  Calculator,
  PieChart,
  Target,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  MoreHorizontal,
  Copy,
  Move,
  RotateCcw,
  CheckSquare,
  Square,
  PlusCircle,
  MinusCircle,
  BookOpen,
  FileSpreadsheet,
  Mail,
  Hash,
  Percent,
  Building2,
  Car,
  Laptop,
  Briefcase,
  Users,
  ShoppingCart,
  Wrench,
  Truck,
  CreditCard,
  PiggyBank,
  Landmark,
  Coins,
  Package,
  Receipt,
  BarChart3,
  LineChart,
  Activity,
  Zap,
  Award,
  Star,
  Plus,
  Edit,
  Trash2,
  Save,
  Database,
  Globe,
  Lock,
  Unlock,
  Key,
  Tag,
  FileCheck,
  FileX,
  AlertTriangle,
  Info,
  HelpCircle,
  FolderOpen,
  File,
  Archive,
  Clock,
  CheckCircle2,
  XCircle2,
  Loader2,
  User,
  UserCheck,
  UserX,
  History,
  Timeline,
  Calendar as CalendarIcon,
  Clock3,
  Timer,
  Stopwatch,
  Hourglass,
  Play,
  Pause,
  Square as SquareIcon,
  Circle,
  Triangle,
  Hexagon,
  Octagon,
  Pentagon,
  Diamond,
  Heart,
  Star as StarIcon,
  Moon,
  Sun,
  Cloud,
  CloudRain,
  CloudSnow,
  CloudLightning,
  CloudDrizzle,
  CloudFog,
  CloudHail,
  CloudSleet,
  CloudSun,
  CloudMoon,
  CloudSunRain,
  CloudMoonRain,
  CloudSnow,
  CloudLightning,
  CloudDrizzle,
  CloudFog,
  CloudHail,
  CloudSleet,
  CloudSun,
  CloudMoon,
  CloudSunRain,
  CloudMoonRain
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'

export default function AccountValidation() {
  const [activeTab, setActiveTab] = useState('validation')
  const [showValidationReport, setShowValidationReport] = useState(false)
  const [showAuditDetails, setShowAuditDetails] = useState(false)
  const [showExport, setShowExport] = useState(false)

  const [validationFilters, setValidationFilters] = useState({
    ruleType: 'all',
    status: 'all',
    dateRange: 'all'
  })

  const [auditFilters, setAuditFilters] = useState({
    dateRange: '2024-01-01',
    endDate: '2024-12-31',
    user: 'all',
    action: 'all',
    account: 'all'
  })

  // Validation Results Data
  const validationResults = [
    { code: '1001', name: 'Cash in Hand', type: 'ASSETS', status: 'Passed', issues: 'None', lastChecked: '2024-03-20 14:30' },
    { code: '1002', name: 'HDFC Bank', type: 'ASSETS', status: 'Passed', issues: 'None', lastChecked: '2024-03-20 14:30' },
    { code: '1003', name: 'SBI Bank', type: 'ASSETS', status: 'Warning', issues: 'Missing HSN code', lastChecked: '2024-03-20 14:30' },
    { code: '1010', name: 'Inventory', type: 'ASSETS', status: 'Passed', issues: 'None', lastChecked: '2024-03-20 14:30' },
    { code: '1020', name: 'Accounts Receivable', type: 'ASSETS', status: 'Failed', issues: 'Invalid parent account', lastChecked: '2024-03-20 14:30' },
    { code: '2001', name: 'Accounts Payable', type: 'LIABILITIES', status: 'Passed', issues: 'None', lastChecked: '2024-03-20 14:30' },
    { code: '3001', name: 'Owner\'s Equity', type: 'EQUITY', status: 'Passed', issues: 'None', lastChecked: '2024-03-20 14:30' },
    { code: '4001', name: 'Sales Revenue', type: 'REVENUE', status: 'Warning', issues: 'Missing GST rate', lastChecked: '2024-03-20 14:30' },
    { code: '5001', name: 'Operating Expenses', type: 'EXPENSES', status: 'Failed', issues: 'Duplicate account code', lastChecked: '2024-03-20 14:30' }
  ]

  // Audit Trail Data
  const auditTrail = [
    { date: '2024-03-20 14:30', user: 'John Doe', action: 'Updated', account: 'Cash in Hand', details: 'Balance: ₹12,34,567', ip: '192.168.1.100' },
    { date: '2024-03-20 14:25', user: 'Jane Smith', action: 'Created', account: 'New Bank Account', details: 'HDFC Bank Account', ip: '192.168.1.101' },
    { date: '2024-03-20 14:20', user: 'Admin', action: 'Activated', account: 'Inventory', details: 'Status: Active', ip: '192.168.1.102' },
    { date: '2024-03-20 14:15', user: 'John Doe', action: 'Updated', account: 'Sales Revenue', details: 'GST Rate: 18%', ip: '192.168.1.100' },
    { date: '2024-03-20 14:10', user: 'Jane Smith', action: 'Deleted', account: 'Old Account', details: 'Account Removed', ip: '192.168.1.101' },
    { date: '2024-03-20 14:05', user: 'Admin', action: 'Created', account: 'New Expense', details: 'Operating Expenses', ip: '192.168.1.102' },
    { date: '2024-03-20 14:00', user: 'John Doe', action: 'Updated', account: 'Accounts Payable', details: 'Balance: ₹34,56,789', ip: '192.168.1.100' },
    { date: '2024-03-19 16:30', user: 'Jane Smith', action: 'Created', account: 'New Revenue', details: 'Service Revenue', ip: '192.168.1.101' },
    { date: '2024-03-19 16:25', user: 'Admin', action: 'Updated', account: 'Owner\'s Equity', details: 'Balance: ₹1,00,00,000', ip: '192.168.1.102' },
    { date: '2024-03-19 16:20', user: 'John Doe', action: 'Activated', account: 'Fixed Assets', details: 'Status: Active', ip: '192.168.1.100' }
  ]

  // Compliance Checks Data
  const complianceChecks = [
    { check: 'Chart of Accounts Structure Valid', status: 'Passed', description: 'All accounts follow proper hierarchy rules' },
    { check: 'Account Codes Follow Standard Format', status: 'Passed', description: 'All account codes are properly formatted' },
    { check: 'Parent-Child Relationships Valid', status: 'Passed', description: 'No circular references or invalid relationships' },
    { check: 'Account Types Properly Classified', status: 'Passed', description: 'All accounts have correct type assignments' },
    { check: 'GST Configuration Complete', status: 'Passed', description: 'All applicable accounts have GST settings' },
    { check: 'Opening Balances Balanced', status: 'Passed', description: 'All opening balances are properly recorded' },
    { check: 'Trial Balance Matches', status: 'Passed', description: 'Trial balance is properly balanced' },
    { check: 'Balance Sheet Balances', status: 'Passed', description: 'Balance sheet totals are correct' },
    { check: 'P&L Statement Complete', status: 'Passed', description: 'Profit & Loss statement is complete' },
    { check: 'All Required Fields Populated', status: 'Passed', description: 'All mandatory fields are filled' }
  ]

  // Helper functions
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount)
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Passed':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Passed</Badge>
      case 'Warning':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Warning</Badge>
      case 'Failed':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Failed</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Passed':
        return <CheckCircle className="h-5 w-5 text-green-600" />
      case 'Warning':
        return <AlertTriangle className="h-5 w-5 text-yellow-600" />
      case 'Failed':
        return <XCircle className="h-5 w-5 text-red-600" />
      default:
        return <Circle className="h-5 w-5 text-gray-600" />
    }
  }

  const getAccountTypeColor = (type: string) => {
    switch (type) {
      case 'ASSETS': return 'text-blue-600'
      case 'LIABILITIES': return 'text-red-600'
      case 'EQUITY': return 'text-green-600'
      case 'REVENUE': return 'text-purple-600'
      case 'EXPENSES': return 'text-orange-600'
      default: return 'text-gray-600'
    }
  }

  const getActionIcon = (action: string) => {
    switch (action) {
      case 'Created':
        return <Plus className="h-4 w-4 text-green-600" />
      case 'Updated':
        return <Edit className="h-4 w-4 text-blue-600" />
      case 'Deleted':
        return <Trash2 className="h-4 w-4 text-red-600" />
      case 'Activated':
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case 'Deactivated':
        return <XCircle className="h-4 w-4 text-red-600" />
      default:
        return <Activity className="h-4 w-4 text-gray-600" />
    }
  }

  const getActionColor = (action: string) => {
    switch (action) {
      case 'Created':
        return 'text-green-600'
      case 'Updated':
        return 'text-blue-600'
      case 'Deleted':
        return 'text-red-600'
      case 'Activated':
        return 'text-green-600'
      case 'Deactivated':
        return 'text-red-600'
      default:
        return 'text-gray-600'
    }
  }

  
  const handleRefreshCwclassNameh4w4mr2Reset = () => {
    console.log('<RefreshCw className="h-4 w-4 mr-2" />
                        Reset clicked');
    // TODO: Implement <RefreshCw className="h-4 w-4 mr-2" />
                        Reset functionality
  };
return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                <Shield className="h-8 w-8 text-purple-600" />
                Account Validation & Audit Trail
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                📊 Financial Management &gt; 🛡️ Validation &amp; Audit &gt; 📋 Compliance &amp; History
              </p>
            </div>
            <div className="flex gap-2 items-center">
              <Button variant="outline" onClick={() => setShowValidationReport(true)}>
                <FileText className="h-4 w-4 mr-2" />
                Validation Report
              </Button>
              <Button variant="outline" onClick={() => setShowExport(true)}>
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              <Button className="bg-purple-600 hover:bg-purple-700 text-white">
                <RefreshCw className="h-4 w-4 mr-2" />
                Run Validation
              </Button>
            </div>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="validation">Validation Rules</TabsTrigger>
            <TabsTrigger value="audit">Audit Trail</TabsTrigger>
            <TabsTrigger value="compliance">Compliance</TabsTrigger>
          </TabsList>

          {/* Validation Rules Tab */}
          <TabsContent value="validation" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5 text-purple-600" />
                  Account Validation Rules
                </CardTitle>
                <CardDescription>
                  Validate account structure, relationships, and compliance
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center mb-4">
            <div className="flex gap-2 items-center">
                      <Select value={validationFilters.ruleType} onValueChange={(value) => setValidationFilters({...validationFilters, ruleType: value})}>
                        <SelectTrigger className="w-40">
                          <SelectValue placeholder="Rule Type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Rules</SelectItem>
                          <SelectItem value="code">Code</SelectItem>
                          <SelectItem value="name">Name</SelectItem>
                          <SelectItem value="hierarchy">Hierarchy</SelectItem>
                          <SelectItem value="balance">Balance</SelectItem>
                          <SelectItem value="gst">GST</SelectItem>
                        </SelectContent>
                      </Select>
                      
                      <Select value={validationFilters.status} onValueChange={(value) => setValidationFilters({...validationFilters, status: value})}>
                        <SelectTrigger className="w-40">
                          <SelectValue placeholder="Status" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Status</SelectItem>
                          <SelectItem value="passed">Passed</SelectItem>
                          <SelectItem value="warning">Warning</SelectItem>
                          <SelectItem value="failed">Failed</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex gap-2 items-center">
              <Button variant="outline">
                        <RefreshCw className="h-4 w-4 mr-2" />
                        Validate All
                      </Button>
                      <Button variant="outline">
                        <FileText className="h-4 w-4 mr-2" />
                        Generate Report
                      </Button>
                      <Buttonvariant="outline" onClick={handleRefreshCwclassNameh4w4mr2Reset}>
                        <RefreshCw className="h-4 w-4 mr-2" />
                        Reset
                      </Button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">
                        {validationResults.filter(r => r.status === 'Passed').length}
                      </div>
                      <div className="text-sm text-gray-600">Passed</div>
                    </div>
                    <div className="text-center p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-yellow-600">
                        {validationResults.filter(r => r.status === 'Warning').length}
                      </div>
                      <div className="text-sm text-gray-600">Warnings</div>
                    </div>
                    <div className="text-center p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-red-600">
                        {validationResults.filter(r => r.status === 'Failed').length}
                      </div>
                      <div className="text-sm text-gray-600">Failed</div>
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-3 px-4 font-semibold">Account Code</th>
                          <th className="text-left py-3 px-4 font-semibold">Account Name</th>
                          <th className="text-left py-3 px-4 font-semibold">Type</th>
                          <th className="text-left py-3 px-4 font-semibold">Status</th>
                          <th className="text-left py-3 px-4 font-semibold">Issues</th>
                          <th className="text-left py-3 px-4 font-semibold">Last Checked</th>
                          <th className="text-left py-3 px-4 font-semibold">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {validationResults.map((result, index) => (
                          <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                            <td className="py-3 px-4 font-mono text-sm">{result.code}</td>
                            <td className="py-3 px-4">{result.name}</td>
                            <td className="py-3 px-4">
                              <span className={`font-medium ${getAccountTypeColor(result.type)}`}>
                                {result.type}
                              </span>
                            </td>
                            <td className="py-3 px-4">
                              <div className="flex items-center gap-2">
                                {getStatusIcon(result.status)}
                                {getStatusBadge(result.status)}
                              </div>
                            </td>
                            <td className="py-3 px-4 text-sm text-gray-600">{result.issues}</td>
                            <td className="py-3 px-4 text-sm text-gray-500">{result.lastChecked}</td>
                            <td className="py-3 px-4">
                              <div className="flex gap-2 items-center">
              <Button variant="ghost" size="sm">
                                  <Eye className="h-4 w-4" />
                                </Button>
                                <Button variant="ghost" size="sm">
                                  <Edit className="h-4 w-4" />
                                </Button>
                                <Button variant="ghost" size="sm">
                                  <RefreshCw className="h-4 w-4" />
                                </Button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Audit Trail Tab */}
          <TabsContent value="audit" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <History className="h-5 w-5 text-blue-600" />
                  Account Audit Trail
                </CardTitle>
                <CardDescription>
                  Complete history of all account changes and activities
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center mb-4">
            <div className="flex gap-2 items-center">
                      <Input
                        type="date"
                        value={auditFilters.dateRange}
                        onChange={(e) => setAuditFilters({...auditFilters, dateRange: e.target.value})}
                        className="w-40"
                      />
                      <Input
                        type="date"
                        value={auditFilters.endDate}
                        onChange={(e) => setAuditFilters({...auditFilters, endDate: e.target.value})}
                        className="w-40"
                      />
                      <Select value={auditFilters.user} onValueChange={(value) => setAuditFilters({...auditFilters, user: value})}>
                        <SelectTrigger className="w-40">
                          <SelectValue placeholder="User" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Users</SelectItem>
                          <SelectItem value="john">John Doe</SelectItem>
                          <SelectItem value="jane">Jane Smith</SelectItem>
                          <SelectItem value="admin">Admin</SelectItem>
                        </SelectContent>
                      </Select>
                      <Select value={auditFilters.action} onValueChange={(value) => setAuditFilters({...auditFilters, action: value})}>
                        <SelectTrigger className="w-40">
                          <SelectValue placeholder="Action" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Actions</SelectItem>
                          <SelectItem value="created">Created</SelectItem>
                          <SelectItem value="updated">Updated</SelectItem>
                          <SelectItem value="deleted">Deleted</SelectItem>
                          <SelectItem value="activated">Activated</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex gap-2 items-center">
              <Button variant="outline">
                        <Search className="h-4 w-4 mr-2" />
                        Search
                      </Button>
                      <Button variant="outline">
                        <RefreshCw className="h-4 w-4 mr-2" />
                        Reset
                      </Button>
                      <Button variant="outline">
                        <Download className="h-4 w-4 mr-2" />
                        Export Audit
                      </Button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                    <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">
                        {auditTrail.length}
                      </div>
                      <div className="text-sm text-gray-600">Total Activities</div>
                    </div>
                    <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">
                        {auditTrail.filter(a => a.action === 'Created').length}
                      </div>
                      <div className="text-sm text-gray-600">Created</div>
                    </div>
                    <div className="text-center p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-yellow-600">
                        {auditTrail.filter(a => a.action === 'Updated').length}
                      </div>
                      <div className="text-sm text-gray-600">Updated</div>
                    </div>
                    <div className="text-center p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-red-600">
                        {auditTrail.filter(a => a.action === 'Deleted').length}
                      </div>
                      <div className="text-sm text-gray-600">Deleted</div>
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-3 px-4 font-semibold">Date/Time</th>
                          <th className="text-left py-3 px-4 font-semibold">User</th>
                          <th className="text-left py-3 px-4 font-semibold">Action</th>
                          <th className="text-left py-3 px-4 font-semibold">Account</th>
                          <th className="text-left py-3 px-4 font-semibold">Details</th>
                          <th className="text-left py-3 px-4 font-semibold">IP Address</th>
                          <th className="text-left py-3 px-4 font-semibold">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {auditTrail.map((item, index) => (
                          <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                            <td className="py-3 px-4 font-mono text-sm">{item.date}</td>
                            <td className="py-3 px-4">
                              <div className="flex items-center gap-2">
                                <User className="h-4 w-4 text-gray-500" />
                                {item.user}
                              </div>
                            </td>
                            <td className="py-3 px-4">
                              <div className="flex items-center gap-2">
                                {getActionIcon(item.action)}
                                <span className={`font-medium ${getActionColor(item.action)}`}>
                                  {item.action}
                                </span>
                              </div>
                            </td>
                            <td className="py-3 px-4 font-medium">{item.account}</td>
                            <td className="py-3 px-4 text-sm text-gray-600">{item.details}</td>
                            <td className="py-3 px-4 font-mono text-sm text-gray-500">{item.ip}</td>
                            <td className="py-3 px-4">
                              <div className="flex gap-2 items-center">
              <Button variant="ghost" size="sm">
                                  <Eye className="h-4 w-4" />
                                </Button>
                                <Button variant="ghost" size="sm">
                                  <Download className="h-4 w-4" />
                                </Button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Compliance Tab */}
          <TabsContent value="compliance" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  Compliance Checks
                </CardTitle>
                <CardDescription>
                  Verify compliance with accounting standards and regulations
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">
                        {complianceChecks.filter(c => c.status === 'Passed').length}
                      </div>
                      <div className="text-sm text-gray-600">Passed Checks</div>
                    </div>
                    <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">
                        {complianceChecks.length}
                      </div>
                      <div className="text-sm text-gray-600">Total Checks</div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {complianceChecks.map((check, index) => (
                      <div key={index} className="flex items-start gap-3 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                        <div className="flex-1">
                          <div className="font-medium text-gray-900 dark:text-white">{check.check}</div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">{check.description}</div>
                        </div>
                        <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                          {check.status}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Validation Report Dialog */}
        <Dialog open={showValidationReport} onOpenChange={setShowValidationReport}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-purple-600" />
                Validation Report
              </DialogTitle>
              <DialogDescription>
                Detailed validation report with all checks and results
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">
                    {validationResults.filter(r => r.status === 'Passed').length}
                  </div>
                  <div className="text-sm text-gray-600">Passed</div>
                </div>
                <div className="text-center p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                  <div className="text-2xl font-bold text-yellow-600">
                    {validationResults.filter(r => r.status === 'Warning').length}
                  </div>
                  <div className="text-sm text-gray-600">Warnings</div>
                </div>
                <div className="text-center p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                  <div className="text-2xl font-bold text-red-600">
                    {validationResults.filter(r => r.status === 'Failed').length}
                  </div>
                  <div className="text-sm text-gray-600">Failed</div>
                </div>
              </div>
              
              <div className="space-y-3">
                <h4 className="font-semibold">Validation Summary</h4>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Total Accounts Validated:</span>
                    <span className="font-semibold">{validationResults.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Passed:</span>
                    <span className="font-semibold text-green-600">
                      {validationResults.filter(r => r.status === 'Passed').length}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Warnings:</span>
                    <span className="font-semibold text-yellow-600">
                      {validationResults.filter(r => r.status === 'Warning').length}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Failed:</span>
                    <span className="font-semibold text-red-600">
                      {validationResults.filter(r => r.status === 'Failed').length}
                    </span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowValidationReport(false)}>
                Close
              </Button>
              <Button>
                <Download className="h-4 w-4 mr-2" />
                Export Report
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Export Dialog */}
        <Dialog open={showExport} onOpenChange={setShowExport}>
          <DialogContent className="max-w-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Download className="h-5 w-5 text-purple-600" />
                Export Data
              </DialogTitle>
              <DialogDescription>
                Choose export format and options for validation and audit data
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div>
                <Label htmlFor="exportFormat">Export Format</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select format" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="excel">Excel (.xlsx)</SelectItem>
                    <SelectItem value="pdf">PDF (.pdf)</SelectItem>
                    <SelectItem value="csv">CSV (.csv)</SelectItem>
                    <SelectItem value="json">JSON (.json)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label>Export Options</Label>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeValidation" defaultChecked />
                    <Label htmlFor="includeValidation">Include Validation Results</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeAudit" defaultChecked />
                    <Label htmlFor="includeAudit">Include Audit Trail</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeCompliance" defaultChecked />
                    <Label htmlFor="includeCompliance">Include Compliance Checks</Label>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowExport(false)}>
                Cancel
              </Button>
              <Button>
                <Download className="h-4 w-4 mr-2" />
                Export Data
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}

                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">
                        {validationResults.filter(r => r.status === 'Passed').length}
                      </div>
                      <div className="text-sm text-gray-600">Passed</div>
                    </div>
                    <div className="text-center p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-yellow-600">
                        {validationResults.filter(r => r.status === 'Warning').length}
                      </div>
                      <div className="text-sm text-gray-600">Warnings</div>
                    </div>
                    <div className="text-center p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-red-600">
                        {validationResults.filter(r => r.status === 'Failed').length}
                      </div>
                      <div className="text-sm text-gray-600">Failed</div>
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-3 px-4 font-semibold">Account Code</th>
                          <th className="text-left py-3 px-4 font-semibold">Account Name</th>
                          <th className="text-left py-3 px-4 font-semibold">Type</th>
                          <th className="text-left py-3 px-4 font-semibold">Status</th>
                          <th className="text-left py-3 px-4 font-semibold">Issues</th>
                          <th className="text-left py-3 px-4 font-semibold">Last Checked</th>
                          <th className="text-left py-3 px-4 font-semibold">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {validationResults.map((result, index) => (
                          <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                            <td className="py-3 px-4 font-mono text-sm">{result.code}</td>
                            <td className="py-3 px-4">{result.name}</td>
                            <td className="py-3 px-4">
                              <span className={`font-medium ${getAccountTypeColor(result.type)}`}>
                                {result.type}
                              </span>
                            </td>
                            <td className="py-3 px-4">
                              <div className="flex items-center gap-2">
                                {getStatusIcon(result.status)}
                                {getStatusBadge(result.status)}
                              </div>
                            </td>
                            <td className="py-3 px-4 text-sm text-gray-600">{result.issues}</td>
                            <td className="py-3 px-4 text-sm text-gray-500">{result.lastChecked}</td>
                            <td className="py-3 px-4">
                              <div className="flex gap-2 items-center">
              'use client'

import { useState } from 'react'
import { 
  Shield, 
  Download, 
  FileText, 
  RefreshCw, 
  Calendar,
  Building,
  DollarSign,
  CheckCircle,
  AlertCircle,
  XCircle,
  TrendingUp,
  TrendingDown,
  Eye,
  Settings,
  Filter,
  Search,
  IndianRupee,
  Calculator,
  PieChart,
  Target,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  MoreHorizontal,
  Copy,
  Move,
  RotateCcw,
  CheckSquare,
  Square,
  PlusCircle,
  MinusCircle,
  BookOpen,
  FileSpreadsheet,
  Mail,
  Hash,
  Percent,
  Building2,
  Car,
  Laptop,
  Briefcase,
  Users,
  ShoppingCart,
  Wrench,
  Truck,
  CreditCard,
  PiggyBank,
  Landmark,
  Coins,
  Package,
  Receipt,
  BarChart3,
  LineChart,
  Activity,
  Zap,
  Award,
  Star,
  Plus,
  Edit,
  Trash2,
  Save,
  Database,
  Globe,
  Lock,
  Unlock,
  Key,
  Tag,
  FileCheck,
  FileX,
  AlertTriangle,
  Info,
  HelpCircle,
  FolderOpen,
  File,
  Archive,
  Clock,
  CheckCircle2,
  XCircle2,
  Loader2,
  User,
  UserCheck,
  UserX,
  History,
  Timeline,
  Calendar as CalendarIcon,
  Clock3,
  Timer,
  Stopwatch,
  Hourglass,
  Play,
  Pause,
  Square as SquareIcon,
  Circle,
  Triangle,
  Hexagon,
  Octagon,
  Pentagon,
  Diamond,
  Heart,
  Star as StarIcon,
  Moon,
  Sun,
  Cloud,
  CloudRain,
  CloudSnow,
  CloudLightning,
  CloudDrizzle,
  CloudFog,
  CloudHail,
  CloudSleet,
  CloudSun,
  CloudMoon,
  CloudSunRain,
  CloudMoonRain,
  CloudSnow,
  CloudLightning,
  CloudDrizzle,
  CloudFog,
  CloudHail,
  CloudSleet,
  CloudSun,
  CloudMoon,
  CloudSunRain,
  CloudMoonRain
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'

export default function AccountValidation() {
  const [activeTab, setActiveTab] = useState('validation')
  const [showValidationReport, setShowValidationReport] = useState(false)
  const [showAuditDetails, setShowAuditDetails] = useState(false)
  const [showExport, setShowExport] = useState(false)

  const [validationFilters, setValidationFilters] = useState({
    ruleType: 'all',
    status: 'all',
    dateRange: 'all'
  })

  const [auditFilters, setAuditFilters] = useState({
    dateRange: '2024-01-01',
    endDate: '2024-12-31',
    user: 'all',
    action: 'all',
    account: 'all'
  })

  // Validation Results Data
  const validationResults = [
    { code: '1001', name: 'Cash in Hand', type: 'ASSETS', status: 'Passed', issues: 'None', lastChecked: '2024-03-20 14:30' },
    { code: '1002', name: 'HDFC Bank', type: 'ASSETS', status: 'Passed', issues: 'None', lastChecked: '2024-03-20 14:30' },
    { code: '1003', name: 'SBI Bank', type: 'ASSETS', status: 'Warning', issues: 'Missing HSN code', lastChecked: '2024-03-20 14:30' },
    { code: '1010', name: 'Inventory', type: 'ASSETS', status: 'Passed', issues: 'None', lastChecked: '2024-03-20 14:30' },
    { code: '1020', name: 'Accounts Receivable', type: 'ASSETS', status: 'Failed', issues: 'Invalid parent account', lastChecked: '2024-03-20 14:30' },
    { code: '2001', name: 'Accounts Payable', type: 'LIABILITIES', status: 'Passed', issues: 'None', lastChecked: '2024-03-20 14:30' },
    { code: '3001', name: 'Owner\'s Equity', type: 'EQUITY', status: 'Passed', issues: 'None', lastChecked: '2024-03-20 14:30' },
    { code: '4001', name: 'Sales Revenue', type: 'REVENUE', status: 'Warning', issues: 'Missing GST rate', lastChecked: '2024-03-20 14:30' },
    { code: '5001', name: 'Operating Expenses', type: 'EXPENSES', status: 'Failed', issues: 'Duplicate account code', lastChecked: '2024-03-20 14:30' }
  ]

  // Audit Trail Data
  const auditTrail = [
    { date: '2024-03-20 14:30', user: 'John Doe', action: 'Updated', account: 'Cash in Hand', details: 'Balance: ₹12,34,567', ip: '192.168.1.100' },
    { date: '2024-03-20 14:25', user: 'Jane Smith', action: 'Created', account: 'New Bank Account', details: 'HDFC Bank Account', ip: '192.168.1.101' },
    { date: '2024-03-20 14:20', user: 'Admin', action: 'Activated', account: 'Inventory', details: 'Status: Active', ip: '192.168.1.102' },
    { date: '2024-03-20 14:15', user: 'John Doe', action: 'Updated', account: 'Sales Revenue', details: 'GST Rate: 18%', ip: '192.168.1.100' },
    { date: '2024-03-20 14:10', user: 'Jane Smith', action: 'Deleted', account: 'Old Account', details: 'Account Removed', ip: '192.168.1.101' },
    { date: '2024-03-20 14:05', user: 'Admin', action: 'Created', account: 'New Expense', details: 'Operating Expenses', ip: '192.168.1.102' },
    { date: '2024-03-20 14:00', user: 'John Doe', action: 'Updated', account: 'Accounts Payable', details: 'Balance: ₹34,56,789', ip: '192.168.1.100' },
    { date: '2024-03-19 16:30', user: 'Jane Smith', action: 'Created', account: 'New Revenue', details: 'Service Revenue', ip: '192.168.1.101' },
    { date: '2024-03-19 16:25', user: 'Admin', action: 'Updated', account: 'Owner\'s Equity', details: 'Balance: ₹1,00,00,000', ip: '192.168.1.102' },
    { date: '2024-03-19 16:20', user: 'John Doe', action: 'Activated', account: 'Fixed Assets', details: 'Status: Active', ip: '192.168.1.100' }
  ]

  // Compliance Checks Data
  const complianceChecks = [
    { check: 'Chart of Accounts Structure Valid', status: 'Passed', description: 'All accounts follow proper hierarchy rules' },
    { check: 'Account Codes Follow Standard Format', status: 'Passed', description: 'All account codes are properly formatted' },
    { check: 'Parent-Child Relationships Valid', status: 'Passed', description: 'No circular references or invalid relationships' },
    { check: 'Account Types Properly Classified', status: 'Passed', description: 'All accounts have correct type assignments' },
    { check: 'GST Configuration Complete', status: 'Passed', description: 'All applicable accounts have GST settings' },
    { check: 'Opening Balances Balanced', status: 'Passed', description: 'All opening balances are properly recorded' },
    { check: 'Trial Balance Matches', status: 'Passed', description: 'Trial balance is properly balanced' },
    { check: 'Balance Sheet Balances', status: 'Passed', description: 'Balance sheet totals are correct' },
    { check: 'P&L Statement Complete', status: 'Passed', description: 'Profit & Loss statement is complete' },
    { check: 'All Required Fields Populated', status: 'Passed', description: 'All mandatory fields are filled' }
  ]

  // Helper functions
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount)
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Passed':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Passed</Badge>
      case 'Warning':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Warning</Badge>
      case 'Failed':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Failed</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Passed':
        return <CheckCircle className="h-5 w-5 text-green-600" />
      case 'Warning':
        return <AlertTriangle className="h-5 w-5 text-yellow-600" />
      case 'Failed':
        return <XCircle className="h-5 w-5 text-red-600" />
      default:
        return <Circle className="h-5 w-5 text-gray-600" />
    }
  }

  const getAccountTypeColor = (type: string) => {
    switch (type) {
      case 'ASSETS': return 'text-blue-600'
      case 'LIABILITIES': return 'text-red-600'
      case 'EQUITY': return 'text-green-600'
      case 'REVENUE': return 'text-purple-600'
      case 'EXPENSES': return 'text-orange-600'
      default: return 'text-gray-600'
    }
  }

  const getActionIcon = (action: string) => {
    switch (action) {
      case 'Created':
        return <Plus className="h-4 w-4 text-green-600" />
      case 'Updated':
        return <Edit className="h-4 w-4 text-blue-600" />
      case 'Deleted':
        return <Trash2 className="h-4 w-4 text-red-600" />
      case 'Activated':
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case 'Deactivated':
        return <XCircle className="h-4 w-4 text-red-600" />
      default:
        return <Activity className="h-4 w-4 text-gray-600" />
    }
  }

  const getActionColor = (action: string) => {
    switch (action) {
      case 'Created':
        return 'text-green-600'
      case 'Updated':
        return 'text-blue-600'
      case 'Deleted':
        return 'text-red-600'
      case 'Activated':
        return 'text-green-600'
      case 'Deactivated':
        return 'text-red-600'
      default:
        return 'text-gray-600'
    }
  }

  
  const handleEyeclassNameh4w4 = () => {
    console.log('<Eye className="h-4 w-4" /> clicked');
    // TODO: Implement <Eye className="h-4 w-4" /> functionality
  };
return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                <Shield className="h-8 w-8 text-purple-600" />
                Account Validation & Audit Trail
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                📊 Financial Management &gt; 🛡️ Validation &amp; Audit &gt; 📋 Compliance &amp; History
              </p>
            </div>
            <div className="flex gap-2 items-center">
              <Button variant="outline" onClick={() => setShowValidationReport(true)}>
                <FileText className="h-4 w-4 mr-2" />
                Validation Report
              </Button>
              <Button variant="outline" onClick={() => setShowExport(true)}>
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              <Button className="bg-purple-600 hover:bg-purple-700 text-white">
                <RefreshCw className="h-4 w-4 mr-2" />
                Run Validation
              </Button>
            </div>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="validation">Validation Rules</TabsTrigger>
            <TabsTrigger value="audit">Audit Trail</TabsTrigger>
            <TabsTrigger value="compliance">Compliance</TabsTrigger>
          </TabsList>

          {/* Validation Rules Tab */}
          <TabsContent value="validation" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5 text-purple-600" />
                  Account Validation Rules
                </CardTitle>
                <CardDescription>
                  Validate account structure, relationships, and compliance
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center mb-4">
            <div className="flex gap-2 items-center">
                      <Select value={validationFilters.ruleType} onValueChange={(value) => setValidationFilters({...validationFilters, ruleType: value})}>
                        <SelectTrigger className="w-40">
                          <SelectValue placeholder="Rule Type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Rules</SelectItem>
                          <SelectItem value="code">Code</SelectItem>
                          <SelectItem value="name">Name</SelectItem>
                          <SelectItem value="hierarchy">Hierarchy</SelectItem>
                          <SelectItem value="balance">Balance</SelectItem>
                          <SelectItem value="gst">GST</SelectItem>
                        </SelectContent>
                      </Select>
                      
                      <Select value={validationFilters.status} onValueChange={(value) => setValidationFilters({...validationFilters, status: value})}>
                        <SelectTrigger className="w-40">
                          <SelectValue placeholder="Status" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Status</SelectItem>
                          <SelectItem value="passed">Passed</SelectItem>
                          <SelectItem value="warning">Warning</SelectItem>
                          <SelectItem value="failed">Failed</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex gap-2 items-center">
              <Button variant="outline">
                        <RefreshCw className="h-4 w-4 mr-2" />
                        Validate All
                      </Button>
                      <Button variant="outline">
                        <FileText className="h-4 w-4 mr-2" />
                        Generate Report
                      </Button>
                      <Button variant="outline">
                        <RefreshCw className="h-4 w-4 mr-2" />
                        Reset
                      </Button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">
                        {validationResults.filter(r => r.status === 'Passed').length}
                      </div>
                      <div className="text-sm text-gray-600">Passed</div>
                    </div>
                    <div className="text-center p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-yellow-600">
                        {validationResults.filter(r => r.status === 'Warning').length}
                      </div>
                      <div className="text-sm text-gray-600">Warnings</div>
                    </div>
                    <div className="text-center p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-red-600">
                        {validationResults.filter(r => r.status === 'Failed').length}
                      </div>
                      <div className="text-sm text-gray-600">Failed</div>
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-3 px-4 font-semibold">Account Code</th>
                          <th className="text-left py-3 px-4 font-semibold">Account Name</th>
                          <th className="text-left py-3 px-4 font-semibold">Type</th>
                          <th className="text-left py-3 px-4 font-semibold">Status</th>
                          <th className="text-left py-3 px-4 font-semibold">Issues</th>
                          <th className="text-left py-3 px-4 font-semibold">Last Checked</th>
                          <th className="text-left py-3 px-4 font-semibold">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {validationResults.map((result, index) => (
                          <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                            <td className="py-3 px-4 font-mono text-sm">{result.code}</td>
                            <td className="py-3 px-4">{result.name}</td>
                            <td className="py-3 px-4">
                              <span className={`font-medium ${getAccountTypeColor(result.type)}`}>
                                {result.type}
                              </span>
                            </td>
                            <td className="py-3 px-4">
                              <div className="flex items-center gap-2">
                                {getStatusIcon(result.status)}
                                {getStatusBadge(result.status)}
                              </div>
                            </td>
                            <td className="py-3 px-4 text-sm text-gray-600">{result.issues}</td>
                            <td className="py-3 px-4 text-sm text-gray-500">{result.lastChecked}</td>
                            <td className="py-3 px-4">
                              <div className="flex gap-2 items-center">
              <Buttonvariant="ghost" size="sm" onClick={handleEyeclassNameh4w4}>
                                  <Eye className="h-4 w-4" />
                                </Button>
                                <Button variant="ghost" size="sm">
                                  <Edit className="h-4 w-4" />
                                </Button>
                                <Button variant="ghost" size="sm">
                                  <RefreshCw className="h-4 w-4" />
                                </Button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Audit Trail Tab */}
          <TabsContent value="audit" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <History className="h-5 w-5 text-blue-600" />
                  Account Audit Trail
                </CardTitle>
                <CardDescription>
                  Complete history of all account changes and activities
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center mb-4">
            <div className="flex gap-2 items-center">
                      <Input
                        type="date"
                        value={auditFilters.dateRange}
                        onChange={(e) => setAuditFilters({...auditFilters, dateRange: e.target.value})}
                        className="w-40"
                      />
                      <Input
                        type="date"
                        value={auditFilters.endDate}
                        onChange={(e) => setAuditFilters({...auditFilters, endDate: e.target.value})}
                        className="w-40"
                      />
                      <Select value={auditFilters.user} onValueChange={(value) => setAuditFilters({...auditFilters, user: value})}>
                        <SelectTrigger className="w-40">
                          <SelectValue placeholder="User" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Users</SelectItem>
                          <SelectItem value="john">John Doe</SelectItem>
                          <SelectItem value="jane">Jane Smith</SelectItem>
                          <SelectItem value="admin">Admin</SelectItem>
                        </SelectContent>
                      </Select>
                      <Select value={auditFilters.action} onValueChange={(value) => setAuditFilters({...auditFilters, action: value})}>
                        <SelectTrigger className="w-40">
                          <SelectValue placeholder="Action" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Actions</SelectItem>
                          <SelectItem value="created">Created</SelectItem>
                          <SelectItem value="updated">Updated</SelectItem>
                          <SelectItem value="deleted">Deleted</SelectItem>
                          <SelectItem value="activated">Activated</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex gap-2 items-center">
              <Button variant="outline">
                        <Search className="h-4 w-4 mr-2" />
                        Search
                      </Button>
                      <Button variant="outline">
                        <RefreshCw className="h-4 w-4 mr-2" />
                        Reset
                      </Button>
                      <Button variant="outline">
                        <Download className="h-4 w-4 mr-2" />
                        Export Audit
                      </Button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                    <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">
                        {auditTrail.length}
                      </div>
                      <div className="text-sm text-gray-600">Total Activities</div>
                    </div>
                    <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">
                        {auditTrail.filter(a => a.action === 'Created').length}
                      </div>
                      <div className="text-sm text-gray-600">Created</div>
                    </div>
                    <div className="text-center p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-yellow-600">
                        {auditTrail.filter(a => a.action === 'Updated').length}
                      </div>
                      <div className="text-sm text-gray-600">Updated</div>
                    </div>
                    <div className="text-center p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-red-600">
                        {auditTrail.filter(a => a.action === 'Deleted').length}
                      </div>
                      <div className="text-sm text-gray-600">Deleted</div>
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-3 px-4 font-semibold">Date/Time</th>
                          <th className="text-left py-3 px-4 font-semibold">User</th>
                          <th className="text-left py-3 px-4 font-semibold">Action</th>
                          <th className="text-left py-3 px-4 font-semibold">Account</th>
                          <th className="text-left py-3 px-4 font-semibold">Details</th>
                          <th className="text-left py-3 px-4 font-semibold">IP Address</th>
                          <th className="text-left py-3 px-4 font-semibold">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {auditTrail.map((item, index) => (
                          <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                            <td className="py-3 px-4 font-mono text-sm">{item.date}</td>
                            <td className="py-3 px-4">
                              <div className="flex items-center gap-2">
                                <User className="h-4 w-4 text-gray-500" />
                                {item.user}
                              </div>
                            </td>
                            <td className="py-3 px-4">
                              <div className="flex items-center gap-2">
                                {getActionIcon(item.action)}
                                <span className={`font-medium ${getActionColor(item.action)}`}>
                                  {item.action}
                                </span>
                              </div>
                            </td>
                            <td className="py-3 px-4 font-medium">{item.account}</td>
                            <td className="py-3 px-4 text-sm text-gray-600">{item.details}</td>
                            <td className="py-3 px-4 font-mono text-sm text-gray-500">{item.ip}</td>
                            <td className="py-3 px-4">
                              <div className="flex gap-2 items-center">
              <Button variant="ghost" size="sm">
                                  <Eye className="h-4 w-4" />
                                </Button>
                                <Button variant="ghost" size="sm">
                                  <Download className="h-4 w-4" />
                                </Button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Compliance Tab */}
          <TabsContent value="compliance" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  Compliance Checks
                </CardTitle>
                <CardDescription>
                  Verify compliance with accounting standards and regulations
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">
                        {complianceChecks.filter(c => c.status === 'Passed').length}
                      </div>
                      <div className="text-sm text-gray-600">Passed Checks</div>
                    </div>
                    <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">
                        {complianceChecks.length}
                      </div>
                      <div className="text-sm text-gray-600">Total Checks</div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {complianceChecks.map((check, index) => (
                      <div key={index} className="flex items-start gap-3 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                        <div className="flex-1">
                          <div className="font-medium text-gray-900 dark:text-white">{check.check}</div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">{check.description}</div>
                        </div>
                        <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                          {check.status}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Validation Report Dialog */}
        <Dialog open={showValidationReport} onOpenChange={setShowValidationReport}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-purple-600" />
                Validation Report
              </DialogTitle>
              <DialogDescription>
                Detailed validation report with all checks and results
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">
                    {validationResults.filter(r => r.status === 'Passed').length}
                  </div>
                  <div className="text-sm text-gray-600">Passed</div>
                </div>
                <div className="text-center p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                  <div className="text-2xl font-bold text-yellow-600">
                    {validationResults.filter(r => r.status === 'Warning').length}
                  </div>
                  <div className="text-sm text-gray-600">Warnings</div>
                </div>
                <div className="text-center p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                  <div className="text-2xl font-bold text-red-600">
                    {validationResults.filter(r => r.status === 'Failed').length}
                  </div>
                  <div className="text-sm text-gray-600">Failed</div>
                </div>
              </div>
              
              <div className="space-y-3">
                <h4 className="font-semibold">Validation Summary</h4>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Total Accounts Validated:</span>
                    <span className="font-semibold">{validationResults.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Passed:</span>
                    <span className="font-semibold text-green-600">
                      {validationResults.filter(r => r.status === 'Passed').length}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Warnings:</span>
                    <span className="font-semibold text-yellow-600">
                      {validationResults.filter(r => r.status === 'Warning').length}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Failed:</span>
                    <span className="font-semibold text-red-600">
                      {validationResults.filter(r => r.status === 'Failed').length}
                    </span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowValidationReport(false)}>
                Close
              </Button>
              <Button>
                <Download className="h-4 w-4 mr-2" />
                Export Report
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Export Dialog */}
        <Dialog open={showExport} onOpenChange={setShowExport}>
          <DialogContent className="max-w-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Download className="h-5 w-5 text-purple-600" />
                Export Data
              </DialogTitle>
              <DialogDescription>
                Choose export format and options for validation and audit data
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div>
                <Label htmlFor="exportFormat">Export Format</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select format" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="excel">Excel (.xlsx)</SelectItem>
                    <SelectItem value="pdf">PDF (.pdf)</SelectItem>
                    <SelectItem value="csv">CSV (.csv)</SelectItem>
                    <SelectItem value="json">JSON (.json)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label>Export Options</Label>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeValidation" defaultChecked />
                    <Label htmlFor="includeValidation">Include Validation Results</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeAudit" defaultChecked />
                    <Label htmlFor="includeAudit">Include Audit Trail</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeCompliance" defaultChecked />
                    <Label htmlFor="includeCompliance">Include Compliance Checks</Label>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowExport(false)}>
                Cancel
              </Button>
              <Button>
                <Download className="h-4 w-4 mr-2" />
                Export Data
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}

                                'use client'

import { useState } from 'react'
import { 
  Shield, 
  Download, 
  FileText, 
  RefreshCw, 
  Calendar,
  Building,
  DollarSign,
  CheckCircle,
  AlertCircle,
  XCircle,
  TrendingUp,
  TrendingDown,
  Eye,
  Settings,
  Filter,
  Search,
  IndianRupee,
  Calculator,
  PieChart,
  Target,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  MoreHorizontal,
  Copy,
  Move,
  RotateCcw,
  CheckSquare,
  Square,
  PlusCircle,
  MinusCircle,
  BookOpen,
  FileSpreadsheet,
  Mail,
  Hash,
  Percent,
  Building2,
  Car,
  Laptop,
  Briefcase,
  Users,
  ShoppingCart,
  Wrench,
  Truck,
  CreditCard,
  PiggyBank,
  Landmark,
  Coins,
  Package,
  Receipt,
  BarChart3,
  LineChart,
  Activity,
  Zap,
  Award,
  Star,
  Plus,
  Edit,
  Trash2,
  Save,
  Database,
  Globe,
  Lock,
  Unlock,
  Key,
  Tag,
  FileCheck,
  FileX,
  AlertTriangle,
  Info,
  HelpCircle,
  FolderOpen,
  File,
  Archive,
  Clock,
  CheckCircle2,
  XCircle2,
  Loader2,
  User,
  UserCheck,
  UserX,
  History,
  Timeline,
  Calendar as CalendarIcon,
  Clock3,
  Timer,
  Stopwatch,
  Hourglass,
  Play,
  Pause,
  Square as SquareIcon,
  Circle,
  Triangle,
  Hexagon,
  Octagon,
  Pentagon,
  Diamond,
  Heart,
  Star as StarIcon,
  Moon,
  Sun,
  Cloud,
  CloudRain,
  CloudSnow,
  CloudLightning,
  CloudDrizzle,
  CloudFog,
  CloudHail,
  CloudSleet,
  CloudSun,
  CloudMoon,
  CloudSunRain,
  CloudMoonRain,
  CloudSnow,
  CloudLightning,
  CloudDrizzle,
  CloudFog,
  CloudHail,
  CloudSleet,
  CloudSun,
  CloudMoon,
  CloudSunRain,
  CloudMoonRain
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'

export default function AccountValidation() {
  const [activeTab, setActiveTab] = useState('validation')
  const [showValidationReport, setShowValidationReport] = useState(false)
  const [showAuditDetails, setShowAuditDetails] = useState(false)
  const [showExport, setShowExport] = useState(false)

  const [validationFilters, setValidationFilters] = useState({
    ruleType: 'all',
    status: 'all',
    dateRange: 'all'
  })

  const [auditFilters, setAuditFilters] = useState({
    dateRange: '2024-01-01',
    endDate: '2024-12-31',
    user: 'all',
    action: 'all',
    account: 'all'
  })

  // Validation Results Data
  const validationResults = [
    { code: '1001', name: 'Cash in Hand', type: 'ASSETS', status: 'Passed', issues: 'None', lastChecked: '2024-03-20 14:30' },
    { code: '1002', name: 'HDFC Bank', type: 'ASSETS', status: 'Passed', issues: 'None', lastChecked: '2024-03-20 14:30' },
    { code: '1003', name: 'SBI Bank', type: 'ASSETS', status: 'Warning', issues: 'Missing HSN code', lastChecked: '2024-03-20 14:30' },
    { code: '1010', name: 'Inventory', type: 'ASSETS', status: 'Passed', issues: 'None', lastChecked: '2024-03-20 14:30' },
    { code: '1020', name: 'Accounts Receivable', type: 'ASSETS', status: 'Failed', issues: 'Invalid parent account', lastChecked: '2024-03-20 14:30' },
    { code: '2001', name: 'Accounts Payable', type: 'LIABILITIES', status: 'Passed', issues: 'None', lastChecked: '2024-03-20 14:30' },
    { code: '3001', name: 'Owner\'s Equity', type: 'EQUITY', status: 'Passed', issues: 'None', lastChecked: '2024-03-20 14:30' },
    { code: '4001', name: 'Sales Revenue', type: 'REVENUE', status: 'Warning', issues: 'Missing GST rate', lastChecked: '2024-03-20 14:30' },
    { code: '5001', name: 'Operating Expenses', type: 'EXPENSES', status: 'Failed', issues: 'Duplicate account code', lastChecked: '2024-03-20 14:30' }
  ]

  // Audit Trail Data
  const auditTrail = [
    { date: '2024-03-20 14:30', user: 'John Doe', action: 'Updated', account: 'Cash in Hand', details: 'Balance: ₹12,34,567', ip: '192.168.1.100' },
    { date: '2024-03-20 14:25', user: 'Jane Smith', action: 'Created', account: 'New Bank Account', details: 'HDFC Bank Account', ip: '192.168.1.101' },
    { date: '2024-03-20 14:20', user: 'Admin', action: 'Activated', account: 'Inventory', details: 'Status: Active', ip: '192.168.1.102' },
    { date: '2024-03-20 14:15', user: 'John Doe', action: 'Updated', account: 'Sales Revenue', details: 'GST Rate: 18%', ip: '192.168.1.100' },
    { date: '2024-03-20 14:10', user: 'Jane Smith', action: 'Deleted', account: 'Old Account', details: 'Account Removed', ip: '192.168.1.101' },
    { date: '2024-03-20 14:05', user: 'Admin', action: 'Created', account: 'New Expense', details: 'Operating Expenses', ip: '192.168.1.102' },
    { date: '2024-03-20 14:00', user: 'John Doe', action: 'Updated', account: 'Accounts Payable', details: 'Balance: ₹34,56,789', ip: '192.168.1.100' },
    { date: '2024-03-19 16:30', user: 'Jane Smith', action: 'Created', account: 'New Revenue', details: 'Service Revenue', ip: '192.168.1.101' },
    { date: '2024-03-19 16:25', user: 'Admin', action: 'Updated', account: 'Owner\'s Equity', details: 'Balance: ₹1,00,00,000', ip: '192.168.1.102' },
    { date: '2024-03-19 16:20', user: 'John Doe', action: 'Activated', account: 'Fixed Assets', details: 'Status: Active', ip: '192.168.1.100' }
  ]

  // Compliance Checks Data
  const complianceChecks = [
    { check: 'Chart of Accounts Structure Valid', status: 'Passed', description: 'All accounts follow proper hierarchy rules' },
    { check: 'Account Codes Follow Standard Format', status: 'Passed', description: 'All account codes are properly formatted' },
    { check: 'Parent-Child Relationships Valid', status: 'Passed', description: 'No circular references or invalid relationships' },
    { check: 'Account Types Properly Classified', status: 'Passed', description: 'All accounts have correct type assignments' },
    { check: 'GST Configuration Complete', status: 'Passed', description: 'All applicable accounts have GST settings' },
    { check: 'Opening Balances Balanced', status: 'Passed', description: 'All opening balances are properly recorded' },
    { check: 'Trial Balance Matches', status: 'Passed', description: 'Trial balance is properly balanced' },
    { check: 'Balance Sheet Balances', status: 'Passed', description: 'Balance sheet totals are correct' },
    { check: 'P&L Statement Complete', status: 'Passed', description: 'Profit & Loss statement is complete' },
    { check: 'All Required Fields Populated', status: 'Passed', description: 'All mandatory fields are filled' }
  ]

  // Helper functions
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount)
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Passed':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Passed</Badge>
      case 'Warning':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Warning</Badge>
      case 'Failed':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Failed</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Passed':
        return <CheckCircle className="h-5 w-5 text-green-600" />
      case 'Warning':
        return <AlertTriangle className="h-5 w-5 text-yellow-600" />
      case 'Failed':
        return <XCircle className="h-5 w-5 text-red-600" />
      default:
        return <Circle className="h-5 w-5 text-gray-600" />
    }
  }

  const getAccountTypeColor = (type: string) => {
    switch (type) {
      case 'ASSETS': return 'text-blue-600'
      case 'LIABILITIES': return 'text-red-600'
      case 'EQUITY': return 'text-green-600'
      case 'REVENUE': return 'text-purple-600'
      case 'EXPENSES': return 'text-orange-600'
      default: return 'text-gray-600'
    }
  }

  const getActionIcon = (action: string) => {
    switch (action) {
      case 'Created':
        return <Plus className="h-4 w-4 text-green-600" />
      case 'Updated':
        return <Edit className="h-4 w-4 text-blue-600" />
      case 'Deleted':
        return <Trash2 className="h-4 w-4 text-red-600" />
      case 'Activated':
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case 'Deactivated':
        return <XCircle className="h-4 w-4 text-red-600" />
      default:
        return <Activity className="h-4 w-4 text-gray-600" />
    }
  }

  const getActionColor = (action: string) => {
    switch (action) {
      case 'Created':
        return 'text-green-600'
      case 'Updated':
        return 'text-blue-600'
      case 'Deleted':
        return 'text-red-600'
      case 'Activated':
        return 'text-green-600'
      case 'Deactivated':
        return 'text-red-600'
      default:
        return 'text-gray-600'
    }
  }

  
  const handleEditclassNameh4w4 = () => {
    console.log('<Edit className="h-4 w-4" /> clicked');
    // TODO: Implement <Edit className="h-4 w-4" /> functionality
  };
return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                <Shield className="h-8 w-8 text-purple-600" />
                Account Validation & Audit Trail
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                📊 Financial Management &gt; 🛡️ Validation &amp; Audit &gt; 📋 Compliance &amp; History
              </p>
            </div>
            <div className="flex gap-2 items-center">
              <Button variant="outline" onClick={() => setShowValidationReport(true)}>
                <FileText className="h-4 w-4 mr-2" />
                Validation Report
              </Button>
              <Button variant="outline" onClick={() => setShowExport(true)}>
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              <Button className="bg-purple-600 hover:bg-purple-700 text-white">
                <RefreshCw className="h-4 w-4 mr-2" />
                Run Validation
              </Button>
            </div>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="validation">Validation Rules</TabsTrigger>
            <TabsTrigger value="audit">Audit Trail</TabsTrigger>
            <TabsTrigger value="compliance">Compliance</TabsTrigger>
          </TabsList>

          {/* Validation Rules Tab */}
          <TabsContent value="validation" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5 text-purple-600" />
                  Account Validation Rules
                </CardTitle>
                <CardDescription>
                  Validate account structure, relationships, and compliance
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center mb-4">
            <div className="flex gap-2 items-center">
                      <Select value={validationFilters.ruleType} onValueChange={(value) => setValidationFilters({...validationFilters, ruleType: value})}>
                        <SelectTrigger className="w-40">
                          <SelectValue placeholder="Rule Type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Rules</SelectItem>
                          <SelectItem value="code">Code</SelectItem>
                          <SelectItem value="name">Name</SelectItem>
                          <SelectItem value="hierarchy">Hierarchy</SelectItem>
                          <SelectItem value="balance">Balance</SelectItem>
                          <SelectItem value="gst">GST</SelectItem>
                        </SelectContent>
                      </Select>
                      
                      <Select value={validationFilters.status} onValueChange={(value) => setValidationFilters({...validationFilters, status: value})}>
                        <SelectTrigger className="w-40">
                          <SelectValue placeholder="Status" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Status</SelectItem>
                          <SelectItem value="passed">Passed</SelectItem>
                          <SelectItem value="warning">Warning</SelectItem>
                          <SelectItem value="failed">Failed</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex gap-2 items-center">
              <Button variant="outline">
                        <RefreshCw className="h-4 w-4 mr-2" />
                        Validate All
                      </Button>
                      <Button variant="outline">
                        <FileText className="h-4 w-4 mr-2" />
                        Generate Report
                      </Button>
                      <Button variant="outline">
                        <RefreshCw className="h-4 w-4 mr-2" />
                        Reset
                      </Button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">
                        {validationResults.filter(r => r.status === 'Passed').length}
                      </div>
                      <div className="text-sm text-gray-600">Passed</div>
                    </div>
                    <div className="text-center p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-yellow-600">
                        {validationResults.filter(r => r.status === 'Warning').length}
                      </div>
                      <div className="text-sm text-gray-600">Warnings</div>
                    </div>
                    <div className="text-center p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-red-600">
                        {validationResults.filter(r => r.status === 'Failed').length}
                      </div>
                      <div className="text-sm text-gray-600">Failed</div>
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-3 px-4 font-semibold">Account Code</th>
                          <th className="text-left py-3 px-4 font-semibold">Account Name</th>
                          <th className="text-left py-3 px-4 font-semibold">Type</th>
                          <th className="text-left py-3 px-4 font-semibold">Status</th>
                          <th className="text-left py-3 px-4 font-semibold">Issues</th>
                          <th className="text-left py-3 px-4 font-semibold">Last Checked</th>
                          <th className="text-left py-3 px-4 font-semibold">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {validationResults.map((result, index) => (
                          <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                            <td className="py-3 px-4 font-mono text-sm">{result.code}</td>
                            <td className="py-3 px-4">{result.name}</td>
                            <td className="py-3 px-4">
                              <span className={`font-medium ${getAccountTypeColor(result.type)}`}>
                                {result.type}
                              </span>
                            </td>
                            <td className="py-3 px-4">
                              <div className="flex items-center gap-2">
                                {getStatusIcon(result.status)}
                                {getStatusBadge(result.status)}
                              </div>
                            </td>
                            <td className="py-3 px-4 text-sm text-gray-600">{result.issues}</td>
                            <td className="py-3 px-4 text-sm text-gray-500">{result.lastChecked}</td>
                            <td className="py-3 px-4">
                              <div className="flex gap-2 items-center">
              <Button variant="ghost" size="sm">
                                  <Eye className="h-4 w-4" />
                                </Button>
                                <Buttonvariant="ghost" size="sm" onClick={handleEditclassNameh4w4}>
                                  <Edit className="h-4 w-4" />
                                </Button>
                                <Button variant="ghost" size="sm">
                                  <RefreshCw className="h-4 w-4" />
                                </Button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Audit Trail Tab */}
          <TabsContent value="audit" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <History className="h-5 w-5 text-blue-600" />
                  Account Audit Trail
                </CardTitle>
                <CardDescription>
                  Complete history of all account changes and activities
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center mb-4">
            <div className="flex gap-2 items-center">
                      <Input
                        type="date"
                        value={auditFilters.dateRange}
                        onChange={(e) => setAuditFilters({...auditFilters, dateRange: e.target.value})}
                        className="w-40"
                      />
                      <Input
                        type="date"
                        value={auditFilters.endDate}
                        onChange={(e) => setAuditFilters({...auditFilters, endDate: e.target.value})}
                        className="w-40"
                      />
                      <Select value={auditFilters.user} onValueChange={(value) => setAuditFilters({...auditFilters, user: value})}>
                        <SelectTrigger className="w-40">
                          <SelectValue placeholder="User" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Users</SelectItem>
                          <SelectItem value="john">John Doe</SelectItem>
                          <SelectItem value="jane">Jane Smith</SelectItem>
                          <SelectItem value="admin">Admin</SelectItem>
                        </SelectContent>
                      </Select>
                      <Select value={auditFilters.action} onValueChange={(value) => setAuditFilters({...auditFilters, action: value})}>
                        <SelectTrigger className="w-40">
                          <SelectValue placeholder="Action" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Actions</SelectItem>
                          <SelectItem value="created">Created</SelectItem>
                          <SelectItem value="updated">Updated</SelectItem>
                          <SelectItem value="deleted">Deleted</SelectItem>
                          <SelectItem value="activated">Activated</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex gap-2 items-center">
              <Button variant="outline">
                        <Search className="h-4 w-4 mr-2" />
                        Search
                      </Button>
                      <Button variant="outline">
                        <RefreshCw className="h-4 w-4 mr-2" />
                        Reset
                      </Button>
                      <Button variant="outline">
                        <Download className="h-4 w-4 mr-2" />
                        Export Audit
                      </Button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                    <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">
                        {auditTrail.length}
                      </div>
                      <div className="text-sm text-gray-600">Total Activities</div>
                    </div>
                    <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">
                        {auditTrail.filter(a => a.action === 'Created').length}
                      </div>
                      <div className="text-sm text-gray-600">Created</div>
                    </div>
                    <div className="text-center p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-yellow-600">
                        {auditTrail.filter(a => a.action === 'Updated').length}
                      </div>
                      <div className="text-sm text-gray-600">Updated</div>
                    </div>
                    <div className="text-center p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-red-600">
                        {auditTrail.filter(a => a.action === 'Deleted').length}
                      </div>
                      <div className="text-sm text-gray-600">Deleted</div>
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-3 px-4 font-semibold">Date/Time</th>
                          <th className="text-left py-3 px-4 font-semibold">User</th>
                          <th className="text-left py-3 px-4 font-semibold">Action</th>
                          <th className="text-left py-3 px-4 font-semibold">Account</th>
                          <th className="text-left py-3 px-4 font-semibold">Details</th>
                          <th className="text-left py-3 px-4 font-semibold">IP Address</th>
                          <th className="text-left py-3 px-4 font-semibold">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {auditTrail.map((item, index) => (
                          <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                            <td className="py-3 px-4 font-mono text-sm">{item.date}</td>
                            <td className="py-3 px-4">
                              <div className="flex items-center gap-2">
                                <User className="h-4 w-4 text-gray-500" />
                                {item.user}
                              </div>
                            </td>
                            <td className="py-3 px-4">
                              <div className="flex items-center gap-2">
                                {getActionIcon(item.action)}
                                <span className={`font-medium ${getActionColor(item.action)}`}>
                                  {item.action}
                                </span>
                              </div>
                            </td>
                            <td className="py-3 px-4 font-medium">{item.account}</td>
                            <td className="py-3 px-4 text-sm text-gray-600">{item.details}</td>
                            <td className="py-3 px-4 font-mono text-sm text-gray-500">{item.ip}</td>
                            <td className="py-3 px-4">
                              <div className="flex gap-2 items-center">
              <Button variant="ghost" size="sm">
                                  <Eye className="h-4 w-4" />
                                </Button>
                                <Button variant="ghost" size="sm">
                                  <Download className="h-4 w-4" />
                                </Button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Compliance Tab */}
          <TabsContent value="compliance" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  Compliance Checks
                </CardTitle>
                <CardDescription>
                  Verify compliance with accounting standards and regulations
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">
                        {complianceChecks.filter(c => c.status === 'Passed').length}
                      </div>
                      <div className="text-sm text-gray-600">Passed Checks</div>
                    </div>
                    <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">
                        {complianceChecks.length}
                      </div>
                      <div className="text-sm text-gray-600">Total Checks</div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {complianceChecks.map((check, index) => (
                      <div key={index} className="flex items-start gap-3 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                        <div className="flex-1">
                          <div className="font-medium text-gray-900 dark:text-white">{check.check}</div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">{check.description}</div>
                        </div>
                        <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                          {check.status}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Validation Report Dialog */}
        <Dialog open={showValidationReport} onOpenChange={setShowValidationReport}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-purple-600" />
                Validation Report
              </DialogTitle>
              <DialogDescription>
                Detailed validation report with all checks and results
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">
                    {validationResults.filter(r => r.status === 'Passed').length}
                  </div>
                  <div className="text-sm text-gray-600">Passed</div>
                </div>
                <div className="text-center p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                  <div className="text-2xl font-bold text-yellow-600">
                    {validationResults.filter(r => r.status === 'Warning').length}
                  </div>
                  <div className="text-sm text-gray-600">Warnings</div>
                </div>
                <div className="text-center p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                  <div className="text-2xl font-bold text-red-600">
                    {validationResults.filter(r => r.status === 'Failed').length}
                  </div>
                  <div className="text-sm text-gray-600">Failed</div>
                </div>
              </div>
              
              <div className="space-y-3">
                <h4 className="font-semibold">Validation Summary</h4>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Total Accounts Validated:</span>
                    <span className="font-semibold">{validationResults.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Passed:</span>
                    <span className="font-semibold text-green-600">
                      {validationResults.filter(r => r.status === 'Passed').length}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Warnings:</span>
                    <span className="font-semibold text-yellow-600">
                      {validationResults.filter(r => r.status === 'Warning').length}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Failed:</span>
                    <span className="font-semibold text-red-600">
                      {validationResults.filter(r => r.status === 'Failed').length}
                    </span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowValidationReport(false)}>
                Close
              </Button>
              <Button>
                <Download className="h-4 w-4 mr-2" />
                Export Report
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Export Dialog */}
        <Dialog open={showExport} onOpenChange={setShowExport}>
          <DialogContent className="max-w-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Download className="h-5 w-5 text-purple-600" />
                Export Data
              </DialogTitle>
              <DialogDescription>
                Choose export format and options for validation and audit data
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div>
                <Label htmlFor="exportFormat">Export Format</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select format" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="excel">Excel (.xlsx)</SelectItem>
                    <SelectItem value="pdf">PDF (.pdf)</SelectItem>
                    <SelectItem value="csv">CSV (.csv)</SelectItem>
                    <SelectItem value="json">JSON (.json)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label>Export Options</Label>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeValidation" defaultChecked />
                    <Label htmlFor="includeValidation">Include Validation Results</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeAudit" defaultChecked />
                    <Label htmlFor="includeAudit">Include Audit Trail</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeCompliance" defaultChecked />
                    <Label htmlFor="includeCompliance">Include Compliance Checks</Label>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowExport(false)}>
                Cancel
              </Button>
              <Button>
                <Download className="h-4 w-4 mr-2" />
                Export Data
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}

                                'use client'

import { useState } from 'react'
import { 
  Shield, 
  Download, 
  FileText, 
  RefreshCw, 
  Calendar,
  Building,
  DollarSign,
  CheckCircle,
  AlertCircle,
  XCircle,
  TrendingUp,
  TrendingDown,
  Eye,
  Settings,
  Filter,
  Search,
  IndianRupee,
  Calculator,
  PieChart,
  Target,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  MoreHorizontal,
  Copy,
  Move,
  RotateCcw,
  CheckSquare,
  Square,
  PlusCircle,
  MinusCircle,
  BookOpen,
  FileSpreadsheet,
  Mail,
  Hash,
  Percent,
  Building2,
  Car,
  Laptop,
  Briefcase,
  Users,
  ShoppingCart,
  Wrench,
  Truck,
  CreditCard,
  PiggyBank,
  Landmark,
  Coins,
  Package,
  Receipt,
  BarChart3,
  LineChart,
  Activity,
  Zap,
  Award,
  Star,
  Plus,
  Edit,
  Trash2,
  Save,
  Database,
  Globe,
  Lock,
  Unlock,
  Key,
  Tag,
  FileCheck,
  FileX,
  AlertTriangle,
  Info,
  HelpCircle,
  FolderOpen,
  File,
  Archive,
  Clock,
  CheckCircle2,
  XCircle2,
  Loader2,
  User,
  UserCheck,
  UserX,
  History,
  Timeline,
  Calendar as CalendarIcon,
  Clock3,
  Timer,
  Stopwatch,
  Hourglass,
  Play,
  Pause,
  Square as SquareIcon,
  Circle,
  Triangle,
  Hexagon,
  Octagon,
  Pentagon,
  Diamond,
  Heart,
  Star as StarIcon,
  Moon,
  Sun,
  Cloud,
  CloudRain,
  CloudSnow,
  CloudLightning,
  CloudDrizzle,
  CloudFog,
  CloudHail,
  CloudSleet,
  CloudSun,
  CloudMoon,
  CloudSunRain,
  CloudMoonRain,
  CloudSnow,
  CloudLightning,
  CloudDrizzle,
  CloudFog,
  CloudHail,
  CloudSleet,
  CloudSun,
  CloudMoon,
  CloudSunRain,
  CloudMoonRain
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'

export default function AccountValidation() {
  const [activeTab, setActiveTab] = useState('validation')
  const [showValidationReport, setShowValidationReport] = useState(false)
  const [showAuditDetails, setShowAuditDetails] = useState(false)
  const [showExport, setShowExport] = useState(false)

  const [validationFilters, setValidationFilters] = useState({
    ruleType: 'all',
    status: 'all',
    dateRange: 'all'
  })

  const [auditFilters, setAuditFilters] = useState({
    dateRange: '2024-01-01',
    endDate: '2024-12-31',
    user: 'all',
    action: 'all',
    account: 'all'
  })

  // Validation Results Data
  const validationResults = [
    { code: '1001', name: 'Cash in Hand', type: 'ASSETS', status: 'Passed', issues: 'None', lastChecked: '2024-03-20 14:30' },
    { code: '1002', name: 'HDFC Bank', type: 'ASSETS', status: 'Passed', issues: 'None', lastChecked: '2024-03-20 14:30' },
    { code: '1003', name: 'SBI Bank', type: 'ASSETS', status: 'Warning', issues: 'Missing HSN code', lastChecked: '2024-03-20 14:30' },
    { code: '1010', name: 'Inventory', type: 'ASSETS', status: 'Passed', issues: 'None', lastChecked: '2024-03-20 14:30' },
    { code: '1020', name: 'Accounts Receivable', type: 'ASSETS', status: 'Failed', issues: 'Invalid parent account', lastChecked: '2024-03-20 14:30' },
    { code: '2001', name: 'Accounts Payable', type: 'LIABILITIES', status: 'Passed', issues: 'None', lastChecked: '2024-03-20 14:30' },
    { code: '3001', name: 'Owner\'s Equity', type: 'EQUITY', status: 'Passed', issues: 'None', lastChecked: '2024-03-20 14:30' },
    { code: '4001', name: 'Sales Revenue', type: 'REVENUE', status: 'Warning', issues: 'Missing GST rate', lastChecked: '2024-03-20 14:30' },
    { code: '5001', name: 'Operating Expenses', type: 'EXPENSES', status: 'Failed', issues: 'Duplicate account code', lastChecked: '2024-03-20 14:30' }
  ]

  // Audit Trail Data
  const auditTrail = [
    { date: '2024-03-20 14:30', user: 'John Doe', action: 'Updated', account: 'Cash in Hand', details: 'Balance: ₹12,34,567', ip: '192.168.1.100' },
    { date: '2024-03-20 14:25', user: 'Jane Smith', action: 'Created', account: 'New Bank Account', details: 'HDFC Bank Account', ip: '192.168.1.101' },
    { date: '2024-03-20 14:20', user: 'Admin', action: 'Activated', account: 'Inventory', details: 'Status: Active', ip: '192.168.1.102' },
    { date: '2024-03-20 14:15', user: 'John Doe', action: 'Updated', account: 'Sales Revenue', details: 'GST Rate: 18%', ip: '192.168.1.100' },
    { date: '2024-03-20 14:10', user: 'Jane Smith', action: 'Deleted', account: 'Old Account', details: 'Account Removed', ip: '192.168.1.101' },
    { date: '2024-03-20 14:05', user: 'Admin', action: 'Created', account: 'New Expense', details: 'Operating Expenses', ip: '192.168.1.102' },
    { date: '2024-03-20 14:00', user: 'John Doe', action: 'Updated', account: 'Accounts Payable', details: 'Balance: ₹34,56,789', ip: '192.168.1.100' },
    { date: '2024-03-19 16:30', user: 'Jane Smith', action: 'Created', account: 'New Revenue', details: 'Service Revenue', ip: '192.168.1.101' },
    { date: '2024-03-19 16:25', user: 'Admin', action: 'Updated', account: 'Owner\'s Equity', details: 'Balance: ₹1,00,00,000', ip: '192.168.1.102' },
    { date: '2024-03-19 16:20', user: 'John Doe', action: 'Activated', account: 'Fixed Assets', details: 'Status: Active', ip: '192.168.1.100' }
  ]

  // Compliance Checks Data
  const complianceChecks = [
    { check: 'Chart of Accounts Structure Valid', status: 'Passed', description: 'All accounts follow proper hierarchy rules' },
    { check: 'Account Codes Follow Standard Format', status: 'Passed', description: 'All account codes are properly formatted' },
    { check: 'Parent-Child Relationships Valid', status: 'Passed', description: 'No circular references or invalid relationships' },
    { check: 'Account Types Properly Classified', status: 'Passed', description: 'All accounts have correct type assignments' },
    { check: 'GST Configuration Complete', status: 'Passed', description: 'All applicable accounts have GST settings' },
    { check: 'Opening Balances Balanced', status: 'Passed', description: 'All opening balances are properly recorded' },
    { check: 'Trial Balance Matches', status: 'Passed', description: 'Trial balance is properly balanced' },
    { check: 'Balance Sheet Balances', status: 'Passed', description: 'Balance sheet totals are correct' },
    { check: 'P&L Statement Complete', status: 'Passed', description: 'Profit & Loss statement is complete' },
    { check: 'All Required Fields Populated', status: 'Passed', description: 'All mandatory fields are filled' }
  ]

  // Helper functions
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount)
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Passed':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Passed</Badge>
      case 'Warning':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Warning</Badge>
      case 'Failed':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Failed</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Passed':
        return <CheckCircle className="h-5 w-5 text-green-600" />
      case 'Warning':
        return <AlertTriangle className="h-5 w-5 text-yellow-600" />
      case 'Failed':
        return <XCircle className="h-5 w-5 text-red-600" />
      default:
        return <Circle className="h-5 w-5 text-gray-600" />
    }
  }

  const getAccountTypeColor = (type: string) => {
    switch (type) {
      case 'ASSETS': return 'text-blue-600'
      case 'LIABILITIES': return 'text-red-600'
      case 'EQUITY': return 'text-green-600'
      case 'REVENUE': return 'text-purple-600'
      case 'EXPENSES': return 'text-orange-600'
      default: return 'text-gray-600'
    }
  }

  const getActionIcon = (action: string) => {
    switch (action) {
      case 'Created':
        return <Plus className="h-4 w-4 text-green-600" />
      case 'Updated':
        return <Edit className="h-4 w-4 text-blue-600" />
      case 'Deleted':
        return <Trash2 className="h-4 w-4 text-red-600" />
      case 'Activated':
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case 'Deactivated':
        return <XCircle className="h-4 w-4 text-red-600" />
      default:
        return <Activity className="h-4 w-4 text-gray-600" />
    }
  }

  const getActionColor = (action: string) => {
    switch (action) {
      case 'Created':
        return 'text-green-600'
      case 'Updated':
        return 'text-blue-600'
      case 'Deleted':
        return 'text-red-600'
      case 'Activated':
        return 'text-green-600'
      case 'Deactivated':
        return 'text-red-600'
      default:
        return 'text-gray-600'
    }
  }

  
  const handleRefreshCwclassNameh4w4 = () => {
    console.log('<RefreshCw className="h-4 w-4" /> clicked');
    // TODO: Implement <RefreshCw className="h-4 w-4" /> functionality
  };
return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                <Shield className="h-8 w-8 text-purple-600" />
                Account Validation & Audit Trail
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                📊 Financial Management &gt; 🛡️ Validation &amp; Audit &gt; 📋 Compliance &amp; History
              </p>
            </div>
            <div className="flex gap-2 items-center">
              <Button variant="outline" onClick={() => setShowValidationReport(true)}>
                <FileText className="h-4 w-4 mr-2" />
                Validation Report
              </Button>
              <Button variant="outline" onClick={() => setShowExport(true)}>
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              <Button className="bg-purple-600 hover:bg-purple-700 text-white">
                <RefreshCw className="h-4 w-4 mr-2" />
                Run Validation
              </Button>
            </div>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="validation">Validation Rules</TabsTrigger>
            <TabsTrigger value="audit">Audit Trail</TabsTrigger>
            <TabsTrigger value="compliance">Compliance</TabsTrigger>
          </TabsList>

          {/* Validation Rules Tab */}
          <TabsContent value="validation" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5 text-purple-600" />
                  Account Validation Rules
                </CardTitle>
                <CardDescription>
                  Validate account structure, relationships, and compliance
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center mb-4">
            <div className="flex gap-2 items-center">
                      <Select value={validationFilters.ruleType} onValueChange={(value) => setValidationFilters({...validationFilters, ruleType: value})}>
                        <SelectTrigger className="w-40">
                          <SelectValue placeholder="Rule Type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Rules</SelectItem>
                          <SelectItem value="code">Code</SelectItem>
                          <SelectItem value="name">Name</SelectItem>
                          <SelectItem value="hierarchy">Hierarchy</SelectItem>
                          <SelectItem value="balance">Balance</SelectItem>
                          <SelectItem value="gst">GST</SelectItem>
                        </SelectContent>
                      </Select>
                      
                      <Select value={validationFilters.status} onValueChange={(value) => setValidationFilters({...validationFilters, status: value})}>
                        <SelectTrigger className="w-40">
                          <SelectValue placeholder="Status" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Status</SelectItem>
                          <SelectItem value="passed">Passed</SelectItem>
                          <SelectItem value="warning">Warning</SelectItem>
                          <SelectItem value="failed">Failed</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex gap-2 items-center">
              <Button variant="outline">
                        <RefreshCw className="h-4 w-4 mr-2" />
                        Validate All
                      </Button>
                      <Button variant="outline">
                        <FileText className="h-4 w-4 mr-2" />
                        Generate Report
                      </Button>
                      <Button variant="outline">
                        <RefreshCw className="h-4 w-4 mr-2" />
                        Reset
                      </Button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">
                        {validationResults.filter(r => r.status === 'Passed').length}
                      </div>
                      <div className="text-sm text-gray-600">Passed</div>
                    </div>
                    <div className="text-center p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-yellow-600">
                        {validationResults.filter(r => r.status === 'Warning').length}
                      </div>
                      <div className="text-sm text-gray-600">Warnings</div>
                    </div>
                    <div className="text-center p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-red-600">
                        {validationResults.filter(r => r.status === 'Failed').length}
                      </div>
                      <div className="text-sm text-gray-600">Failed</div>
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-3 px-4 font-semibold">Account Code</th>
                          <th className="text-left py-3 px-4 font-semibold">Account Name</th>
                          <th className="text-left py-3 px-4 font-semibold">Type</th>
                          <th className="text-left py-3 px-4 font-semibold">Status</th>
                          <th className="text-left py-3 px-4 font-semibold">Issues</th>
                          <th className="text-left py-3 px-4 font-semibold">Last Checked</th>
                          <th className="text-left py-3 px-4 font-semibold">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {validationResults.map((result, index) => (
                          <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                            <td className="py-3 px-4 font-mono text-sm">{result.code}</td>
                            <td className="py-3 px-4">{result.name}</td>
                            <td className="py-3 px-4">
                              <span className={`font-medium ${getAccountTypeColor(result.type)}`}>
                                {result.type}
                              </span>
                            </td>
                            <td className="py-3 px-4">
                              <div className="flex items-center gap-2">
                                {getStatusIcon(result.status)}
                                {getStatusBadge(result.status)}
                              </div>
                            </td>
                            <td className="py-3 px-4 text-sm text-gray-600">{result.issues}</td>
                            <td className="py-3 px-4 text-sm text-gray-500">{result.lastChecked}</td>
                            <td className="py-3 px-4">
                              <div className="flex gap-2 items-center">
              <Button variant="ghost" size="sm">
                                  <Eye className="h-4 w-4" />
                                </Button>
                                <Button variant="ghost" size="sm">
                                  <Edit className="h-4 w-4" />
                                </Button>
                                <Buttonvariant="ghost" size="sm" onClick={handleRefreshCwclassNameh4w4}>
                                  <RefreshCw className="h-4 w-4" />
                                </Button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Audit Trail Tab */}
          <TabsContent value="audit" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <History className="h-5 w-5 text-blue-600" />
                  Account Audit Trail
                </CardTitle>
                <CardDescription>
                  Complete history of all account changes and activities
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center mb-4">
            <div className="flex gap-2 items-center">
                      <Input
                        type="date"
                        value={auditFilters.dateRange}
                        onChange={(e) => setAuditFilters({...auditFilters, dateRange: e.target.value})}
                        className="w-40"
                      />
                      <Input
                        type="date"
                        value={auditFilters.endDate}
                        onChange={(e) => setAuditFilters({...auditFilters, endDate: e.target.value})}
                        className="w-40"
                      />
                      <Select value={auditFilters.user} onValueChange={(value) => setAuditFilters({...auditFilters, user: value})}>
                        <SelectTrigger className="w-40">
                          <SelectValue placeholder="User" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Users</SelectItem>
                          <SelectItem value="john">John Doe</SelectItem>
                          <SelectItem value="jane">Jane Smith</SelectItem>
                          <SelectItem value="admin">Admin</SelectItem>
                        </SelectContent>
                      </Select>
                      <Select value={auditFilters.action} onValueChange={(value) => setAuditFilters({...auditFilters, action: value})}>
                        <SelectTrigger className="w-40">
                          <SelectValue placeholder="Action" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Actions</SelectItem>
                          <SelectItem value="created">Created</SelectItem>
                          <SelectItem value="updated">Updated</SelectItem>
                          <SelectItem value="deleted">Deleted</SelectItem>
                          <SelectItem value="activated">Activated</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex gap-2 items-center">
              <Button variant="outline">
                        <Search className="h-4 w-4 mr-2" />
                        Search
                      </Button>
                      <Button variant="outline">
                        <RefreshCw className="h-4 w-4 mr-2" />
                        Reset
                      </Button>
                      <Button variant="outline">
                        <Download className="h-4 w-4 mr-2" />
                        Export Audit
                      </Button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                    <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">
                        {auditTrail.length}
                      </div>
                      <div className="text-sm text-gray-600">Total Activities</div>
                    </div>
                    <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">
                        {auditTrail.filter(a => a.action === 'Created').length}
                      </div>
                      <div className="text-sm text-gray-600">Created</div>
                    </div>
                    <div className="text-center p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-yellow-600">
                        {auditTrail.filter(a => a.action === 'Updated').length}
                      </div>
                      <div className="text-sm text-gray-600">Updated</div>
                    </div>
                    <div className="text-center p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-red-600">
                        {auditTrail.filter(a => a.action === 'Deleted').length}
                      </div>
                      <div className="text-sm text-gray-600">Deleted</div>
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-3 px-4 font-semibold">Date/Time</th>
                          <th className="text-left py-3 px-4 font-semibold">User</th>
                          <th className="text-left py-3 px-4 font-semibold">Action</th>
                          <th className="text-left py-3 px-4 font-semibold">Account</th>
                          <th className="text-left py-3 px-4 font-semibold">Details</th>
                          <th className="text-left py-3 px-4 font-semibold">IP Address</th>
                          <th className="text-left py-3 px-4 font-semibold">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {auditTrail.map((item, index) => (
                          <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                            <td className="py-3 px-4 font-mono text-sm">{item.date}</td>
                            <td className="py-3 px-4">
                              <div className="flex items-center gap-2">
                                <User className="h-4 w-4 text-gray-500" />
                                {item.user}
                              </div>
                            </td>
                            <td className="py-3 px-4">
                              <div className="flex items-center gap-2">
                                {getActionIcon(item.action)}
                                <span className={`font-medium ${getActionColor(item.action)}`}>
                                  {item.action}
                                </span>
                              </div>
                            </td>
                            <td className="py-3 px-4 font-medium">{item.account}</td>
                            <td className="py-3 px-4 text-sm text-gray-600">{item.details}</td>
                            <td className="py-3 px-4 font-mono text-sm text-gray-500">{item.ip}</td>
                            <td className="py-3 px-4">
                              <div className="flex gap-2 items-center">
              <Button variant="ghost" size="sm">
                                  <Eye className="h-4 w-4" />
                                </Button>
                                <Button variant="ghost" size="sm">
                                  <Download className="h-4 w-4" />
                                </Button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Compliance Tab */}
          <TabsContent value="compliance" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  Compliance Checks
                </CardTitle>
                <CardDescription>
                  Verify compliance with accounting standards and regulations
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">
                        {complianceChecks.filter(c => c.status === 'Passed').length}
                      </div>
                      <div className="text-sm text-gray-600">Passed Checks</div>
                    </div>
                    <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">
                        {complianceChecks.length}
                      </div>
                      <div className="text-sm text-gray-600">Total Checks</div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {complianceChecks.map((check, index) => (
                      <div key={index} className="flex items-start gap-3 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                        <div className="flex-1">
                          <div className="font-medium text-gray-900 dark:text-white">{check.check}</div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">{check.description}</div>
                        </div>
                        <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                          {check.status}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Validation Report Dialog */}
        <Dialog open={showValidationReport} onOpenChange={setShowValidationReport}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-purple-600" />
                Validation Report
              </DialogTitle>
              <DialogDescription>
                Detailed validation report with all checks and results
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">
                    {validationResults.filter(r => r.status === 'Passed').length}
                  </div>
                  <div className="text-sm text-gray-600">Passed</div>
                </div>
                <div className="text-center p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                  <div className="text-2xl font-bold text-yellow-600">
                    {validationResults.filter(r => r.status === 'Warning').length}
                  </div>
                  <div className="text-sm text-gray-600">Warnings</div>
                </div>
                <div className="text-center p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                  <div className="text-2xl font-bold text-red-600">
                    {validationResults.filter(r => r.status === 'Failed').length}
                  </div>
                  <div className="text-sm text-gray-600">Failed</div>
                </div>
              </div>
              
              <div className="space-y-3">
                <h4 className="font-semibold">Validation Summary</h4>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Total Accounts Validated:</span>
                    <span className="font-semibold">{validationResults.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Passed:</span>
                    <span className="font-semibold text-green-600">
                      {validationResults.filter(r => r.status === 'Passed').length}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Warnings:</span>
                    <span className="font-semibold text-yellow-600">
                      {validationResults.filter(r => r.status === 'Warning').length}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Failed:</span>
                    <span className="font-semibold text-red-600">
                      {validationResults.filter(r => r.status === 'Failed').length}
                    </span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowValidationReport(false)}>
                Close
              </Button>
              <Button>
                <Download className="h-4 w-4 mr-2" />
                Export Report
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Export Dialog */}
        <Dialog open={showExport} onOpenChange={setShowExport}>
          <DialogContent className="max-w-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Download className="h-5 w-5 text-purple-600" />
                Export Data
              </DialogTitle>
              <DialogDescription>
                Choose export format and options for validation and audit data
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div>
                <Label htmlFor="exportFormat">Export Format</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select format" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="excel">Excel (.xlsx)</SelectItem>
                    <SelectItem value="pdf">PDF (.pdf)</SelectItem>
                    <SelectItem value="csv">CSV (.csv)</SelectItem>
                    <SelectItem value="json">JSON (.json)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label>Export Options</Label>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeValidation" defaultChecked />
                    <Label htmlFor="includeValidation">Include Validation Results</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeAudit" defaultChecked />
                    <Label htmlFor="includeAudit">Include Audit Trail</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeCompliance" defaultChecked />
                    <Label htmlFor="includeCompliance">Include Compliance Checks</Label>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowExport(false)}>
                Cancel
              </Button>
              <Button>
                <Download className="h-4 w-4 mr-2" />
                Export Data
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}

                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Audit Trail Tab */}
          <TabsContent value="audit" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <History className="h-5 w-5 text-blue-600" />
                  Account Audit Trail
                </CardTitle>
                <CardDescription>
                  Complete history of all account changes and activities
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center mb-4">
            <div className="flex gap-2 items-center">
                      <Input
                        type="date"
                        value={auditFilters.dateRange}
                        onChange={(e) => setAuditFilters({...auditFilters, dateRange: e.target.value})}
                        className="w-40"
                      />
                      <Input
                        type="date"
                        value={auditFilters.endDate}
                        onChange={(e) => setAuditFilters({...auditFilters, endDate: e.target.value})}
                        className="w-40"
                      />
                      <Select value={auditFilters.user} onValueChange={(value) => setAuditFilters({...auditFilters, user: value})}>
                        <SelectTrigger className="w-40">
                          <SelectValue placeholder="User" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Users</SelectItem>
                          <SelectItem value="john">John Doe</SelectItem>
                          <SelectItem value="jane">Jane Smith</SelectItem>
                          <SelectItem value="admin">Admin</SelectItem>
                        </SelectContent>
                      </Select>
                      <Select value={auditFilters.action} onValueChange={(value) => setAuditFilters({...auditFilters, action: value})}>
                        <SelectTrigger className="w-40">
                          <SelectValue placeholder="Action" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Actions</SelectItem>
                          <SelectItem value="created">Created</SelectItem>
                          <SelectItem value="updated">Updated</SelectItem>
                          <SelectItem value="deleted">Deleted</SelectItem>
                          <SelectItem value="activated">Activated</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex gap-2 items-center">
              'use client'

import { useState } from 'react'
import { 
  Shield, 
  Download, 
  FileText, 
  RefreshCw, 
  Calendar,
  Building,
  DollarSign,
  CheckCircle,
  AlertCircle,
  XCircle,
  TrendingUp,
  TrendingDown,
  Eye,
  Settings,
  Filter,
  Search,
  IndianRupee,
  Calculator,
  PieChart,
  Target,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  MoreHorizontal,
  Copy,
  Move,
  RotateCcw,
  CheckSquare,
  Square,
  PlusCircle,
  MinusCircle,
  BookOpen,
  FileSpreadsheet,
  Mail,
  Hash,
  Percent,
  Building2,
  Car,
  Laptop,
  Briefcase,
  Users,
  ShoppingCart,
  Wrench,
  Truck,
  CreditCard,
  PiggyBank,
  Landmark,
  Coins,
  Package,
  Receipt,
  BarChart3,
  LineChart,
  Activity,
  Zap,
  Award,
  Star,
  Plus,
  Edit,
  Trash2,
  Save,
  Database,
  Globe,
  Lock,
  Unlock,
  Key,
  Tag,
  FileCheck,
  FileX,
  AlertTriangle,
  Info,
  HelpCircle,
  FolderOpen,
  File,
  Archive,
  Clock,
  CheckCircle2,
  XCircle2,
  Loader2,
  User,
  UserCheck,
  UserX,
  History,
  Timeline,
  Calendar as CalendarIcon,
  Clock3,
  Timer,
  Stopwatch,
  Hourglass,
  Play,
  Pause,
  Square as SquareIcon,
  Circle,
  Triangle,
  Hexagon,
  Octagon,
  Pentagon,
  Diamond,
  Heart,
  Star as StarIcon,
  Moon,
  Sun,
  Cloud,
  CloudRain,
  CloudSnow,
  CloudLightning,
  CloudDrizzle,
  CloudFog,
  CloudHail,
  CloudSleet,
  CloudSun,
  CloudMoon,
  CloudSunRain,
  CloudMoonRain,
  CloudSnow,
  CloudLightning,
  CloudDrizzle,
  CloudFog,
  CloudHail,
  CloudSleet,
  CloudSun,
  CloudMoon,
  CloudSunRain,
  CloudMoonRain
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'

export default function AccountValidation() {
  const [activeTab, setActiveTab] = useState('validation')
  const [showValidationReport, setShowValidationReport] = useState(false)
  const [showAuditDetails, setShowAuditDetails] = useState(false)
  const [showExport, setShowExport] = useState(false)

  const [validationFilters, setValidationFilters] = useState({
    ruleType: 'all',
    status: 'all',
    dateRange: 'all'
  })

  const [auditFilters, setAuditFilters] = useState({
    dateRange: '2024-01-01',
    endDate: '2024-12-31',
    user: 'all',
    action: 'all',
    account: 'all'
  })

  // Validation Results Data
  const validationResults = [
    { code: '1001', name: 'Cash in Hand', type: 'ASSETS', status: 'Passed', issues: 'None', lastChecked: '2024-03-20 14:30' },
    { code: '1002', name: 'HDFC Bank', type: 'ASSETS', status: 'Passed', issues: 'None', lastChecked: '2024-03-20 14:30' },
    { code: '1003', name: 'SBI Bank', type: 'ASSETS', status: 'Warning', issues: 'Missing HSN code', lastChecked: '2024-03-20 14:30' },
    { code: '1010', name: 'Inventory', type: 'ASSETS', status: 'Passed', issues: 'None', lastChecked: '2024-03-20 14:30' },
    { code: '1020', name: 'Accounts Receivable', type: 'ASSETS', status: 'Failed', issues: 'Invalid parent account', lastChecked: '2024-03-20 14:30' },
    { code: '2001', name: 'Accounts Payable', type: 'LIABILITIES', status: 'Passed', issues: 'None', lastChecked: '2024-03-20 14:30' },
    { code: '3001', name: 'Owner\'s Equity', type: 'EQUITY', status: 'Passed', issues: 'None', lastChecked: '2024-03-20 14:30' },
    { code: '4001', name: 'Sales Revenue', type: 'REVENUE', status: 'Warning', issues: 'Missing GST rate', lastChecked: '2024-03-20 14:30' },
    { code: '5001', name: 'Operating Expenses', type: 'EXPENSES', status: 'Failed', issues: 'Duplicate account code', lastChecked: '2024-03-20 14:30' }
  ]

  // Audit Trail Data
  const auditTrail = [
    { date: '2024-03-20 14:30', user: 'John Doe', action: 'Updated', account: 'Cash in Hand', details: 'Balance: ₹12,34,567', ip: '192.168.1.100' },
    { date: '2024-03-20 14:25', user: 'Jane Smith', action: 'Created', account: 'New Bank Account', details: 'HDFC Bank Account', ip: '192.168.1.101' },
    { date: '2024-03-20 14:20', user: 'Admin', action: 'Activated', account: 'Inventory', details: 'Status: Active', ip: '192.168.1.102' },
    { date: '2024-03-20 14:15', user: 'John Doe', action: 'Updated', account: 'Sales Revenue', details: 'GST Rate: 18%', ip: '192.168.1.100' },
    { date: '2024-03-20 14:10', user: 'Jane Smith', action: 'Deleted', account: 'Old Account', details: 'Account Removed', ip: '192.168.1.101' },
    { date: '2024-03-20 14:05', user: 'Admin', action: 'Created', account: 'New Expense', details: 'Operating Expenses', ip: '192.168.1.102' },
    { date: '2024-03-20 14:00', user: 'John Doe', action: 'Updated', account: 'Accounts Payable', details: 'Balance: ₹34,56,789', ip: '192.168.1.100' },
    { date: '2024-03-19 16:30', user: 'Jane Smith', action: 'Created', account: 'New Revenue', details: 'Service Revenue', ip: '192.168.1.101' },
    { date: '2024-03-19 16:25', user: 'Admin', action: 'Updated', account: 'Owner\'s Equity', details: 'Balance: ₹1,00,00,000', ip: '192.168.1.102' },
    { date: '2024-03-19 16:20', user: 'John Doe', action: 'Activated', account: 'Fixed Assets', details: 'Status: Active', ip: '192.168.1.100' }
  ]

  // Compliance Checks Data
  const complianceChecks = [
    { check: 'Chart of Accounts Structure Valid', status: 'Passed', description: 'All accounts follow proper hierarchy rules' },
    { check: 'Account Codes Follow Standard Format', status: 'Passed', description: 'All account codes are properly formatted' },
    { check: 'Parent-Child Relationships Valid', status: 'Passed', description: 'No circular references or invalid relationships' },
    { check: 'Account Types Properly Classified', status: 'Passed', description: 'All accounts have correct type assignments' },
    { check: 'GST Configuration Complete', status: 'Passed', description: 'All applicable accounts have GST settings' },
    { check: 'Opening Balances Balanced', status: 'Passed', description: 'All opening balances are properly recorded' },
    { check: 'Trial Balance Matches', status: 'Passed', description: 'Trial balance is properly balanced' },
    { check: 'Balance Sheet Balances', status: 'Passed', description: 'Balance sheet totals are correct' },
    { check: 'P&L Statement Complete', status: 'Passed', description: 'Profit & Loss statement is complete' },
    { check: 'All Required Fields Populated', status: 'Passed', description: 'All mandatory fields are filled' }
  ]

  // Helper functions
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount)
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Passed':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Passed</Badge>
      case 'Warning':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Warning</Badge>
      case 'Failed':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Failed</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Passed':
        return <CheckCircle className="h-5 w-5 text-green-600" />
      case 'Warning':
        return <AlertTriangle className="h-5 w-5 text-yellow-600" />
      case 'Failed':
        return <XCircle className="h-5 w-5 text-red-600" />
      default:
        return <Circle className="h-5 w-5 text-gray-600" />
    }
  }

  const getAccountTypeColor = (type: string) => {
    switch (type) {
      case 'ASSETS': return 'text-blue-600'
      case 'LIABILITIES': return 'text-red-600'
      case 'EQUITY': return 'text-green-600'
      case 'REVENUE': return 'text-purple-600'
      case 'EXPENSES': return 'text-orange-600'
      default: return 'text-gray-600'
    }
  }

  const getActionIcon = (action: string) => {
    switch (action) {
      case 'Created':
        return <Plus className="h-4 w-4 text-green-600" />
      case 'Updated':
        return <Edit className="h-4 w-4 text-blue-600" />
      case 'Deleted':
        return <Trash2 className="h-4 w-4 text-red-600" />
      case 'Activated':
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case 'Deactivated':
        return <XCircle className="h-4 w-4 text-red-600" />
      default:
        return <Activity className="h-4 w-4 text-gray-600" />
    }
  }

  const getActionColor = (action: string) => {
    switch (action) {
      case 'Created':
        return 'text-green-600'
      case 'Updated':
        return 'text-blue-600'
      case 'Deleted':
        return 'text-red-600'
      case 'Activated':
        return 'text-green-600'
      case 'Deactivated':
        return 'text-red-600'
      default:
        return 'text-gray-600'
    }
  }

  
  const handleSearchclassNameh4w4mr2Search = () => {
    console.log('<Search className="h-4 w-4 mr-2" />
                        Search clicked');
    // TODO: Implement <Search className="h-4 w-4 mr-2" />
                        Search functionality
  };
return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                <Shield className="h-8 w-8 text-purple-600" />
                Account Validation & Audit Trail
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                📊 Financial Management &gt; 🛡️ Validation &amp; Audit &gt; 📋 Compliance &amp; History
              </p>
            </div>
            <div className="flex gap-2 items-center">
              <Button variant="outline" onClick={() => setShowValidationReport(true)}>
                <FileText className="h-4 w-4 mr-2" />
                Validation Report
              </Button>
              <Button variant="outline" onClick={() => setShowExport(true)}>
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              <Button className="bg-purple-600 hover:bg-purple-700 text-white">
                <RefreshCw className="h-4 w-4 mr-2" />
                Run Validation
              </Button>
            </div>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="validation">Validation Rules</TabsTrigger>
            <TabsTrigger value="audit">Audit Trail</TabsTrigger>
            <TabsTrigger value="compliance">Compliance</TabsTrigger>
          </TabsList>

          {/* Validation Rules Tab */}
          <TabsContent value="validation" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5 text-purple-600" />
                  Account Validation Rules
                </CardTitle>
                <CardDescription>
                  Validate account structure, relationships, and compliance
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center mb-4">
            <div className="flex gap-2 items-center">
                      <Select value={validationFilters.ruleType} onValueChange={(value) => setValidationFilters({...validationFilters, ruleType: value})}>
                        <SelectTrigger className="w-40">
                          <SelectValue placeholder="Rule Type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Rules</SelectItem>
                          <SelectItem value="code">Code</SelectItem>
                          <SelectItem value="name">Name</SelectItem>
                          <SelectItem value="hierarchy">Hierarchy</SelectItem>
                          <SelectItem value="balance">Balance</SelectItem>
                          <SelectItem value="gst">GST</SelectItem>
                        </SelectContent>
                      </Select>
                      
                      <Select value={validationFilters.status} onValueChange={(value) => setValidationFilters({...validationFilters, status: value})}>
                        <SelectTrigger className="w-40">
                          <SelectValue placeholder="Status" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Status</SelectItem>
                          <SelectItem value="passed">Passed</SelectItem>
                          <SelectItem value="warning">Warning</SelectItem>
                          <SelectItem value="failed">Failed</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex gap-2 items-center">
              <Button variant="outline">
                        <RefreshCw className="h-4 w-4 mr-2" />
                        Validate All
                      </Button>
                      <Button variant="outline">
                        <FileText className="h-4 w-4 mr-2" />
                        Generate Report
                      </Button>
                      <Button variant="outline">
                        <RefreshCw className="h-4 w-4 mr-2" />
                        Reset
                      </Button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">
                        {validationResults.filter(r => r.status === 'Passed').length}
                      </div>
                      <div className="text-sm text-gray-600">Passed</div>
                    </div>
                    <div className="text-center p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-yellow-600">
                        {validationResults.filter(r => r.status === 'Warning').length}
                      </div>
                      <div className="text-sm text-gray-600">Warnings</div>
                    </div>
                    <div className="text-center p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-red-600">
                        {validationResults.filter(r => r.status === 'Failed').length}
                      </div>
                      <div className="text-sm text-gray-600">Failed</div>
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-3 px-4 font-semibold">Account Code</th>
                          <th className="text-left py-3 px-4 font-semibold">Account Name</th>
                          <th className="text-left py-3 px-4 font-semibold">Type</th>
                          <th className="text-left py-3 px-4 font-semibold">Status</th>
                          <th className="text-left py-3 px-4 font-semibold">Issues</th>
                          <th className="text-left py-3 px-4 font-semibold">Last Checked</th>
                          <th className="text-left py-3 px-4 font-semibold">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {validationResults.map((result, index) => (
                          <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                            <td className="py-3 px-4 font-mono text-sm">{result.code}</td>
                            <td className="py-3 px-4">{result.name}</td>
                            <td className="py-3 px-4">
                              <span className={`font-medium ${getAccountTypeColor(result.type)}`}>
                                {result.type}
                              </span>
                            </td>
                            <td className="py-3 px-4">
                              <div className="flex items-center gap-2">
                                {getStatusIcon(result.status)}
                                {getStatusBadge(result.status)}
                              </div>
                            </td>
                            <td className="py-3 px-4 text-sm text-gray-600">{result.issues}</td>
                            <td className="py-3 px-4 text-sm text-gray-500">{result.lastChecked}</td>
                            <td className="py-3 px-4">
                              <div className="flex gap-2 items-center">
              <Button variant="ghost" size="sm">
                                  <Eye className="h-4 w-4" />
                                </Button>
                                <Button variant="ghost" size="sm">
                                  <Edit className="h-4 w-4" />
                                </Button>
                                <Button variant="ghost" size="sm">
                                  <RefreshCw className="h-4 w-4" />
                                </Button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Audit Trail Tab */}
          <TabsContent value="audit" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <History className="h-5 w-5 text-blue-600" />
                  Account Audit Trail
                </CardTitle>
                <CardDescription>
                  Complete history of all account changes and activities
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center mb-4">
            <div className="flex gap-2 items-center">
                      <Input
                        type="date"
                        value={auditFilters.dateRange}
                        onChange={(e) => setAuditFilters({...auditFilters, dateRange: e.target.value})}
                        className="w-40"
                      />
                      <Input
                        type="date"
                        value={auditFilters.endDate}
                        onChange={(e) => setAuditFilters({...auditFilters, endDate: e.target.value})}
                        className="w-40"
                      />
                      <Select value={auditFilters.user} onValueChange={(value) => setAuditFilters({...auditFilters, user: value})}>
                        <SelectTrigger className="w-40">
                          <SelectValue placeholder="User" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Users</SelectItem>
                          <SelectItem value="john">John Doe</SelectItem>
                          <SelectItem value="jane">Jane Smith</SelectItem>
                          <SelectItem value="admin">Admin</SelectItem>
                        </SelectContent>
                      </Select>
                      <Select value={auditFilters.action} onValueChange={(value) => setAuditFilters({...auditFilters, action: value})}>
                        <SelectTrigger className="w-40">
                          <SelectValue placeholder="Action" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Actions</SelectItem>
                          <SelectItem value="created">Created</SelectItem>
                          <SelectItem value="updated">Updated</SelectItem>
                          <SelectItem value="deleted">Deleted</SelectItem>
                          <SelectItem value="activated">Activated</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex gap-2 items-center">
              <Buttonvariant="outline" onClick={handleSearchclassNameh4w4mr2Search}>
                        <Search className="h-4 w-4 mr-2" />
                        Search
                      </Button>
                      <Button variant="outline">
                        <RefreshCw className="h-4 w-4 mr-2" />
                        Reset
                      </Button>
                      <Button variant="outline">
                        <Download className="h-4 w-4 mr-2" />
                        Export Audit
                      </Button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                    <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">
                        {auditTrail.length}
                      </div>
                      <div className="text-sm text-gray-600">Total Activities</div>
                    </div>
                    <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">
                        {auditTrail.filter(a => a.action === 'Created').length}
                      </div>
                      <div className="text-sm text-gray-600">Created</div>
                    </div>
                    <div className="text-center p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-yellow-600">
                        {auditTrail.filter(a => a.action === 'Updated').length}
                      </div>
                      <div className="text-sm text-gray-600">Updated</div>
                    </div>
                    <div className="text-center p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-red-600">
                        {auditTrail.filter(a => a.action === 'Deleted').length}
                      </div>
                      <div className="text-sm text-gray-600">Deleted</div>
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-3 px-4 font-semibold">Date/Time</th>
                          <th className="text-left py-3 px-4 font-semibold">User</th>
                          <th className="text-left py-3 px-4 font-semibold">Action</th>
                          <th className="text-left py-3 px-4 font-semibold">Account</th>
                          <th className="text-left py-3 px-4 font-semibold">Details</th>
                          <th className="text-left py-3 px-4 font-semibold">IP Address</th>
                          <th className="text-left py-3 px-4 font-semibold">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {auditTrail.map((item, index) => (
                          <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                            <td className="py-3 px-4 font-mono text-sm">{item.date}</td>
                            <td className="py-3 px-4">
                              <div className="flex items-center gap-2">
                                <User className="h-4 w-4 text-gray-500" />
                                {item.user}
                              </div>
                            </td>
                            <td className="py-3 px-4">
                              <div className="flex items-center gap-2">
                                {getActionIcon(item.action)}
                                <span className={`font-medium ${getActionColor(item.action)}`}>
                                  {item.action}
                                </span>
                              </div>
                            </td>
                            <td className="py-3 px-4 font-medium">{item.account}</td>
                            <td className="py-3 px-4 text-sm text-gray-600">{item.details}</td>
                            <td className="py-3 px-4 font-mono text-sm text-gray-500">{item.ip}</td>
                            <td className="py-3 px-4">
                              <div className="flex gap-2 items-center">
              <Button variant="ghost" size="sm">
                                  <Eye className="h-4 w-4" />
                                </Button>
                                <Button variant="ghost" size="sm">
                                  <Download className="h-4 w-4" />
                                </Button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Compliance Tab */}
          <TabsContent value="compliance" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  Compliance Checks
                </CardTitle>
                <CardDescription>
                  Verify compliance with accounting standards and regulations
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">
                        {complianceChecks.filter(c => c.status === 'Passed').length}
                      </div>
                      <div className="text-sm text-gray-600">Passed Checks</div>
                    </div>
                    <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">
                        {complianceChecks.length}
                      </div>
                      <div className="text-sm text-gray-600">Total Checks</div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {complianceChecks.map((check, index) => (
                      <div key={index} className="flex items-start gap-3 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                        <div className="flex-1">
                          <div className="font-medium text-gray-900 dark:text-white">{check.check}</div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">{check.description}</div>
                        </div>
                        <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                          {check.status}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Validation Report Dialog */}
        <Dialog open={showValidationReport} onOpenChange={setShowValidationReport}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-purple-600" />
                Validation Report
              </DialogTitle>
              <DialogDescription>
                Detailed validation report with all checks and results
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">
                    {validationResults.filter(r => r.status === 'Passed').length}
                  </div>
                  <div className="text-sm text-gray-600">Passed</div>
                </div>
                <div className="text-center p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                  <div className="text-2xl font-bold text-yellow-600">
                    {validationResults.filter(r => r.status === 'Warning').length}
                  </div>
                  <div className="text-sm text-gray-600">Warnings</div>
                </div>
                <div className="text-center p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                  <div className="text-2xl font-bold text-red-600">
                    {validationResults.filter(r => r.status === 'Failed').length}
                  </div>
                  <div className="text-sm text-gray-600">Failed</div>
                </div>
              </div>
              
              <div className="space-y-3">
                <h4 className="font-semibold">Validation Summary</h4>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Total Accounts Validated:</span>
                    <span className="font-semibold">{validationResults.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Passed:</span>
                    <span className="font-semibold text-green-600">
                      {validationResults.filter(r => r.status === 'Passed').length}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Warnings:</span>
                    <span className="font-semibold text-yellow-600">
                      {validationResults.filter(r => r.status === 'Warning').length}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Failed:</span>
                    <span className="font-semibold text-red-600">
                      {validationResults.filter(r => r.status === 'Failed').length}
                    </span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowValidationReport(false)}>
                Close
              </Button>
              <Button>
                <Download className="h-4 w-4 mr-2" />
                Export Report
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Export Dialog */}
        <Dialog open={showExport} onOpenChange={setShowExport}>
          <DialogContent className="max-w-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Download className="h-5 w-5 text-purple-600" />
                Export Data
              </DialogTitle>
              <DialogDescription>
                Choose export format and options for validation and audit data
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div>
                <Label htmlFor="exportFormat">Export Format</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select format" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="excel">Excel (.xlsx)</SelectItem>
                    <SelectItem value="pdf">PDF (.pdf)</SelectItem>
                    <SelectItem value="csv">CSV (.csv)</SelectItem>
                    <SelectItem value="json">JSON (.json)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label>Export Options</Label>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeValidation" defaultChecked />
                    <Label htmlFor="includeValidation">Include Validation Results</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeAudit" defaultChecked />
                    <Label htmlFor="includeAudit">Include Audit Trail</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeCompliance" defaultChecked />
                    <Label htmlFor="includeCompliance">Include Compliance Checks</Label>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowExport(false)}>
                Cancel
              </Button>
              <Button>
                <Download className="h-4 w-4 mr-2" />
                Export Data
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}

                      'use client'

import { useState } from 'react'
import { 
  Shield, 
  Download, 
  FileText, 
  RefreshCw, 
  Calendar,
  Building,
  DollarSign,
  CheckCircle,
  AlertCircle,
  XCircle,
  TrendingUp,
  TrendingDown,
  Eye,
  Settings,
  Filter,
  Search,
  IndianRupee,
  Calculator,
  PieChart,
  Target,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  MoreHorizontal,
  Copy,
  Move,
  RotateCcw,
  CheckSquare,
  Square,
  PlusCircle,
  MinusCircle,
  BookOpen,
  FileSpreadsheet,
  Mail,
  Hash,
  Percent,
  Building2,
  Car,
  Laptop,
  Briefcase,
  Users,
  ShoppingCart,
  Wrench,
  Truck,
  CreditCard,
  PiggyBank,
  Landmark,
  Coins,
  Package,
  Receipt,
  BarChart3,
  LineChart,
  Activity,
  Zap,
  Award,
  Star,
  Plus,
  Edit,
  Trash2,
  Save,
  Database,
  Globe,
  Lock,
  Unlock,
  Key,
  Tag,
  FileCheck,
  FileX,
  AlertTriangle,
  Info,
  HelpCircle,
  FolderOpen,
  File,
  Archive,
  Clock,
  CheckCircle2,
  XCircle2,
  Loader2,
  User,
  UserCheck,
  UserX,
  History,
  Timeline,
  Calendar as CalendarIcon,
  Clock3,
  Timer,
  Stopwatch,
  Hourglass,
  Play,
  Pause,
  Square as SquareIcon,
  Circle,
  Triangle,
  Hexagon,
  Octagon,
  Pentagon,
  Diamond,
  Heart,
  Star as StarIcon,
  Moon,
  Sun,
  Cloud,
  CloudRain,
  CloudSnow,
  CloudLightning,
  CloudDrizzle,
  CloudFog,
  CloudHail,
  CloudSleet,
  CloudSun,
  CloudMoon,
  CloudSunRain,
  CloudMoonRain,
  CloudSnow,
  CloudLightning,
  CloudDrizzle,
  CloudFog,
  CloudHail,
  CloudSleet,
  CloudSun,
  CloudMoon,
  CloudSunRain,
  CloudMoonRain
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'

export default function AccountValidation() {
  const [activeTab, setActiveTab] = useState('validation')
  const [showValidationReport, setShowValidationReport] = useState(false)
  const [showAuditDetails, setShowAuditDetails] = useState(false)
  const [showExport, setShowExport] = useState(false)

  const [validationFilters, setValidationFilters] = useState({
    ruleType: 'all',
    status: 'all',
    dateRange: 'all'
  })

  const [auditFilters, setAuditFilters] = useState({
    dateRange: '2024-01-01',
    endDate: '2024-12-31',
    user: 'all',
    action: 'all',
    account: 'all'
  })

  // Validation Results Data
  const validationResults = [
    { code: '1001', name: 'Cash in Hand', type: 'ASSETS', status: 'Passed', issues: 'None', lastChecked: '2024-03-20 14:30' },
    { code: '1002', name: 'HDFC Bank', type: 'ASSETS', status: 'Passed', issues: 'None', lastChecked: '2024-03-20 14:30' },
    { code: '1003', name: 'SBI Bank', type: 'ASSETS', status: 'Warning', issues: 'Missing HSN code', lastChecked: '2024-03-20 14:30' },
    { code: '1010', name: 'Inventory', type: 'ASSETS', status: 'Passed', issues: 'None', lastChecked: '2024-03-20 14:30' },
    { code: '1020', name: 'Accounts Receivable', type: 'ASSETS', status: 'Failed', issues: 'Invalid parent account', lastChecked: '2024-03-20 14:30' },
    { code: '2001', name: 'Accounts Payable', type: 'LIABILITIES', status: 'Passed', issues: 'None', lastChecked: '2024-03-20 14:30' },
    { code: '3001', name: 'Owner\'s Equity', type: 'EQUITY', status: 'Passed', issues: 'None', lastChecked: '2024-03-20 14:30' },
    { code: '4001', name: 'Sales Revenue', type: 'REVENUE', status: 'Warning', issues: 'Missing GST rate', lastChecked: '2024-03-20 14:30' },
    { code: '5001', name: 'Operating Expenses', type: 'EXPENSES', status: 'Failed', issues: 'Duplicate account code', lastChecked: '2024-03-20 14:30' }
  ]

  // Audit Trail Data
  const auditTrail = [
    { date: '2024-03-20 14:30', user: 'John Doe', action: 'Updated', account: 'Cash in Hand', details: 'Balance: ₹12,34,567', ip: '192.168.1.100' },
    { date: '2024-03-20 14:25', user: 'Jane Smith', action: 'Created', account: 'New Bank Account', details: 'HDFC Bank Account', ip: '192.168.1.101' },
    { date: '2024-03-20 14:20', user: 'Admin', action: 'Activated', account: 'Inventory', details: 'Status: Active', ip: '192.168.1.102' },
    { date: '2024-03-20 14:15', user: 'John Doe', action: 'Updated', account: 'Sales Revenue', details: 'GST Rate: 18%', ip: '192.168.1.100' },
    { date: '2024-03-20 14:10', user: 'Jane Smith', action: 'Deleted', account: 'Old Account', details: 'Account Removed', ip: '192.168.1.101' },
    { date: '2024-03-20 14:05', user: 'Admin', action: 'Created', account: 'New Expense', details: 'Operating Expenses', ip: '192.168.1.102' },
    { date: '2024-03-20 14:00', user: 'John Doe', action: 'Updated', account: 'Accounts Payable', details: 'Balance: ₹34,56,789', ip: '192.168.1.100' },
    { date: '2024-03-19 16:30', user: 'Jane Smith', action: 'Created', account: 'New Revenue', details: 'Service Revenue', ip: '192.168.1.101' },
    { date: '2024-03-19 16:25', user: 'Admin', action: 'Updated', account: 'Owner\'s Equity', details: 'Balance: ₹1,00,00,000', ip: '192.168.1.102' },
    { date: '2024-03-19 16:20', user: 'John Doe', action: 'Activated', account: 'Fixed Assets', details: 'Status: Active', ip: '192.168.1.100' }
  ]

  // Compliance Checks Data
  const complianceChecks = [
    { check: 'Chart of Accounts Structure Valid', status: 'Passed', description: 'All accounts follow proper hierarchy rules' },
    { check: 'Account Codes Follow Standard Format', status: 'Passed', description: 'All account codes are properly formatted' },
    { check: 'Parent-Child Relationships Valid', status: 'Passed', description: 'No circular references or invalid relationships' },
    { check: 'Account Types Properly Classified', status: 'Passed', description: 'All accounts have correct type assignments' },
    { check: 'GST Configuration Complete', status: 'Passed', description: 'All applicable accounts have GST settings' },
    { check: 'Opening Balances Balanced', status: 'Passed', description: 'All opening balances are properly recorded' },
    { check: 'Trial Balance Matches', status: 'Passed', description: 'Trial balance is properly balanced' },
    { check: 'Balance Sheet Balances', status: 'Passed', description: 'Balance sheet totals are correct' },
    { check: 'P&L Statement Complete', status: 'Passed', description: 'Profit & Loss statement is complete' },
    { check: 'All Required Fields Populated', status: 'Passed', description: 'All mandatory fields are filled' }
  ]

  // Helper functions
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount)
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Passed':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Passed</Badge>
      case 'Warning':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Warning</Badge>
      case 'Failed':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Failed</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Passed':
        return <CheckCircle className="h-5 w-5 text-green-600" />
      case 'Warning':
        return <AlertTriangle className="h-5 w-5 text-yellow-600" />
      case 'Failed':
        return <XCircle className="h-5 w-5 text-red-600" />
      default:
        return <Circle className="h-5 w-5 text-gray-600" />
    }
  }

  const getAccountTypeColor = (type: string) => {
    switch (type) {
      case 'ASSETS': return 'text-blue-600'
      case 'LIABILITIES': return 'text-red-600'
      case 'EQUITY': return 'text-green-600'
      case 'REVENUE': return 'text-purple-600'
      case 'EXPENSES': return 'text-orange-600'
      default: return 'text-gray-600'
    }
  }

  const getActionIcon = (action: string) => {
    switch (action) {
      case 'Created':
        return <Plus className="h-4 w-4 text-green-600" />
      case 'Updated':
        return <Edit className="h-4 w-4 text-blue-600" />
      case 'Deleted':
        return <Trash2 className="h-4 w-4 text-red-600" />
      case 'Activated':
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case 'Deactivated':
        return <XCircle className="h-4 w-4 text-red-600" />
      default:
        return <Activity className="h-4 w-4 text-gray-600" />
    }
  }

  const getActionColor = (action: string) => {
    switch (action) {
      case 'Created':
        return 'text-green-600'
      case 'Updated':
        return 'text-blue-600'
      case 'Deleted':
        return 'text-red-600'
      case 'Activated':
        return 'text-green-600'
      case 'Deactivated':
        return 'text-red-600'
      default:
        return 'text-gray-600'
    }
  }

  
  const handleRefreshCwclassNameh4w4mr2Reset = () => {
    console.log('<RefreshCw className="h-4 w-4 mr-2" />
                        Reset clicked');
    // TODO: Implement <RefreshCw className="h-4 w-4 mr-2" />
                        Reset functionality
  };
return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                <Shield className="h-8 w-8 text-purple-600" />
                Account Validation & Audit Trail
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                📊 Financial Management &gt; 🛡️ Validation &amp; Audit &gt; 📋 Compliance &amp; History
              </p>
            </div>
            <div className="flex gap-2 items-center">
              <Button variant="outline" onClick={() => setShowValidationReport(true)}>
                <FileText className="h-4 w-4 mr-2" />
                Validation Report
              </Button>
              <Button variant="outline" onClick={() => setShowExport(true)}>
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              <Button className="bg-purple-600 hover:bg-purple-700 text-white">
                <RefreshCw className="h-4 w-4 mr-2" />
                Run Validation
              </Button>
            </div>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="validation">Validation Rules</TabsTrigger>
            <TabsTrigger value="audit">Audit Trail</TabsTrigger>
            <TabsTrigger value="compliance">Compliance</TabsTrigger>
          </TabsList>

          {/* Validation Rules Tab */}
          <TabsContent value="validation" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5 text-purple-600" />
                  Account Validation Rules
                </CardTitle>
                <CardDescription>
                  Validate account structure, relationships, and compliance
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center mb-4">
            <div className="flex gap-2 items-center">
                      <Select value={validationFilters.ruleType} onValueChange={(value) => setValidationFilters({...validationFilters, ruleType: value})}>
                        <SelectTrigger className="w-40">
                          <SelectValue placeholder="Rule Type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Rules</SelectItem>
                          <SelectItem value="code">Code</SelectItem>
                          <SelectItem value="name">Name</SelectItem>
                          <SelectItem value="hierarchy">Hierarchy</SelectItem>
                          <SelectItem value="balance">Balance</SelectItem>
                          <SelectItem value="gst">GST</SelectItem>
                        </SelectContent>
                      </Select>
                      
                      <Select value={validationFilters.status} onValueChange={(value) => setValidationFilters({...validationFilters, status: value})}>
                        <SelectTrigger className="w-40">
                          <SelectValue placeholder="Status" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Status</SelectItem>
                          <SelectItem value="passed">Passed</SelectItem>
                          <SelectItem value="warning">Warning</SelectItem>
                          <SelectItem value="failed">Failed</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex gap-2 items-center">
              <Button variant="outline">
                        <RefreshCw className="h-4 w-4 mr-2" />
                        Validate All
                      </Button>
                      <Button variant="outline">
                        <FileText className="h-4 w-4 mr-2" />
                        Generate Report
                      </Button>
                      <Buttonvariant="outline" onClick={handleRefreshCwclassNameh4w4mr2Reset}>
                        <RefreshCw className="h-4 w-4 mr-2" />
                        Reset
                      </Button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">
                        {validationResults.filter(r => r.status === 'Passed').length}
                      </div>
                      <div className="text-sm text-gray-600">Passed</div>
                    </div>
                    <div className="text-center p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-yellow-600">
                        {validationResults.filter(r => r.status === 'Warning').length}
                      </div>
                      <div className="text-sm text-gray-600">Warnings</div>
                    </div>
                    <div className="text-center p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-red-600">
                        {validationResults.filter(r => r.status === 'Failed').length}
                      </div>
                      <div className="text-sm text-gray-600">Failed</div>
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-3 px-4 font-semibold">Account Code</th>
                          <th className="text-left py-3 px-4 font-semibold">Account Name</th>
                          <th className="text-left py-3 px-4 font-semibold">Type</th>
                          <th className="text-left py-3 px-4 font-semibold">Status</th>
                          <th className="text-left py-3 px-4 font-semibold">Issues</th>
                          <th className="text-left py-3 px-4 font-semibold">Last Checked</th>
                          <th className="text-left py-3 px-4 font-semibold">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {validationResults.map((result, index) => (
                          <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                            <td className="py-3 px-4 font-mono text-sm">{result.code}</td>
                            <td className="py-3 px-4">{result.name}</td>
                            <td className="py-3 px-4">
                              <span className={`font-medium ${getAccountTypeColor(result.type)}`}>
                                {result.type}
                              </span>
                            </td>
                            <td className="py-3 px-4">
                              <div className="flex items-center gap-2">
                                {getStatusIcon(result.status)}
                                {getStatusBadge(result.status)}
                              </div>
                            </td>
                            <td className="py-3 px-4 text-sm text-gray-600">{result.issues}</td>
                            <td className="py-3 px-4 text-sm text-gray-500">{result.lastChecked}</td>
                            <td className="py-3 px-4">
                              <div className="flex gap-2 items-center">
              <Button variant="ghost" size="sm">
                                  <Eye className="h-4 w-4" />
                                </Button>
                                <Button variant="ghost" size="sm">
                                  <Edit className="h-4 w-4" />
                                </Button>
                                <Button variant="ghost" size="sm">
                                  <RefreshCw className="h-4 w-4" />
                                </Button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Audit Trail Tab */}
          <TabsContent value="audit" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <History className="h-5 w-5 text-blue-600" />
                  Account Audit Trail
                </CardTitle>
                <CardDescription>
                  Complete history of all account changes and activities
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center mb-4">
            <div className="flex gap-2 items-center">
                      <Input
                        type="date"
                        value={auditFilters.dateRange}
                        onChange={(e) => setAuditFilters({...auditFilters, dateRange: e.target.value})}
                        className="w-40"
                      />
                      <Input
                        type="date"
                        value={auditFilters.endDate}
                        onChange={(e) => setAuditFilters({...auditFilters, endDate: e.target.value})}
                        className="w-40"
                      />
                      <Select value={auditFilters.user} onValueChange={(value) => setAuditFilters({...auditFilters, user: value})}>
                        <SelectTrigger className="w-40">
                          <SelectValue placeholder="User" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Users</SelectItem>
                          <SelectItem value="john">John Doe</SelectItem>
                          <SelectItem value="jane">Jane Smith</SelectItem>
                          <SelectItem value="admin">Admin</SelectItem>
                        </SelectContent>
                      </Select>
                      <Select value={auditFilters.action} onValueChange={(value) => setAuditFilters({...auditFilters, action: value})}>
                        <SelectTrigger className="w-40">
                          <SelectValue placeholder="Action" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Actions</SelectItem>
                          <SelectItem value="created">Created</SelectItem>
                          <SelectItem value="updated">Updated</SelectItem>
                          <SelectItem value="deleted">Deleted</SelectItem>
                          <SelectItem value="activated">Activated</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex gap-2 items-center">
              <Button variant="outline">
                        <Search className="h-4 w-4 mr-2" />
                        Search
                      </Button>
                      <Button variant="outline">
                        <RefreshCw className="h-4 w-4 mr-2" />
                        Reset
                      </Button>
                      <Button variant="outline">
                        <Download className="h-4 w-4 mr-2" />
                        Export Audit
                      </Button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                    <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">
                        {auditTrail.length}
                      </div>
                      <div className="text-sm text-gray-600">Total Activities</div>
                    </div>
                    <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">
                        {auditTrail.filter(a => a.action === 'Created').length}
                      </div>
                      <div className="text-sm text-gray-600">Created</div>
                    </div>
                    <div className="text-center p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-yellow-600">
                        {auditTrail.filter(a => a.action === 'Updated').length}
                      </div>
                      <div className="text-sm text-gray-600">Updated</div>
                    </div>
                    <div className="text-center p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-red-600">
                        {auditTrail.filter(a => a.action === 'Deleted').length}
                      </div>
                      <div className="text-sm text-gray-600">Deleted</div>
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-3 px-4 font-semibold">Date/Time</th>
                          <th className="text-left py-3 px-4 font-semibold">User</th>
                          <th className="text-left py-3 px-4 font-semibold">Action</th>
                          <th className="text-left py-3 px-4 font-semibold">Account</th>
                          <th className="text-left py-3 px-4 font-semibold">Details</th>
                          <th className="text-left py-3 px-4 font-semibold">IP Address</th>
                          <th className="text-left py-3 px-4 font-semibold">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {auditTrail.map((item, index) => (
                          <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                            <td className="py-3 px-4 font-mono text-sm">{item.date}</td>
                            <td className="py-3 px-4">
                              <div className="flex items-center gap-2">
                                <User className="h-4 w-4 text-gray-500" />
                                {item.user}
                              </div>
                            </td>
                            <td className="py-3 px-4">
                              <div className="flex items-center gap-2">
                                {getActionIcon(item.action)}
                                <span className={`font-medium ${getActionColor(item.action)}`}>
                                  {item.action}
                                </span>
                              </div>
                            </td>
                            <td className="py-3 px-4 font-medium">{item.account}</td>
                            <td className="py-3 px-4 text-sm text-gray-600">{item.details}</td>
                            <td className="py-3 px-4 font-mono text-sm text-gray-500">{item.ip}</td>
                            <td className="py-3 px-4">
                              <div className="flex gap-2 items-center">
              <Button variant="ghost" size="sm">
                                  <Eye className="h-4 w-4" />
                                </Button>
                                <Button variant="ghost" size="sm">
                                  <Download className="h-4 w-4" />
                                </Button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Compliance Tab */}
          <TabsContent value="compliance" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  Compliance Checks
                </CardTitle>
                <CardDescription>
                  Verify compliance with accounting standards and regulations
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">
                        {complianceChecks.filter(c => c.status === 'Passed').length}
                      </div>
                      <div className="text-sm text-gray-600">Passed Checks</div>
                    </div>
                    <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">
                        {complianceChecks.length}
                      </div>
                      <div className="text-sm text-gray-600">Total Checks</div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {complianceChecks.map((check, index) => (
                      <div key={index} className="flex items-start gap-3 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                        <div className="flex-1">
                          <div className="font-medium text-gray-900 dark:text-white">{check.check}</div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">{check.description}</div>
                        </div>
                        <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                          {check.status}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Validation Report Dialog */}
        <Dialog open={showValidationReport} onOpenChange={setShowValidationReport}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-purple-600" />
                Validation Report
              </DialogTitle>
              <DialogDescription>
                Detailed validation report with all checks and results
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">
                    {validationResults.filter(r => r.status === 'Passed').length}
                  </div>
                  <div className="text-sm text-gray-600">Passed</div>
                </div>
                <div className="text-center p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                  <div className="text-2xl font-bold text-yellow-600">
                    {validationResults.filter(r => r.status === 'Warning').length}
                  </div>
                  <div className="text-sm text-gray-600">Warnings</div>
                </div>
                <div className="text-center p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                  <div className="text-2xl font-bold text-red-600">
                    {validationResults.filter(r => r.status === 'Failed').length}
                  </div>
                  <div className="text-sm text-gray-600">Failed</div>
                </div>
              </div>
              
              <div className="space-y-3">
                <h4 className="font-semibold">Validation Summary</h4>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Total Accounts Validated:</span>
                    <span className="font-semibold">{validationResults.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Passed:</span>
                    <span className="font-semibold text-green-600">
                      {validationResults.filter(r => r.status === 'Passed').length}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Warnings:</span>
                    <span className="font-semibold text-yellow-600">
                      {validationResults.filter(r => r.status === 'Warning').length}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Failed:</span>
                    <span className="font-semibold text-red-600">
                      {validationResults.filter(r => r.status === 'Failed').length}
                    </span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowValidationReport(false)}>
                Close
              </Button>
              <Button>
                <Download className="h-4 w-4 mr-2" />
                Export Report
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Export Dialog */}
        <Dialog open={showExport} onOpenChange={setShowExport}>
          <DialogContent className="max-w-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Download className="h-5 w-5 text-purple-600" />
                Export Data
              </DialogTitle>
              <DialogDescription>
                Choose export format and options for validation and audit data
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div>
                <Label htmlFor="exportFormat">Export Format</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select format" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="excel">Excel (.xlsx)</SelectItem>
                    <SelectItem value="pdf">PDF (.pdf)</SelectItem>
                    <SelectItem value="csv">CSV (.csv)</SelectItem>
                    <SelectItem value="json">JSON (.json)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label>Export Options</Label>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeValidation" defaultChecked />
                    <Label htmlFor="includeValidation">Include Validation Results</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeAudit" defaultChecked />
                    <Label htmlFor="includeAudit">Include Audit Trail</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeCompliance" defaultChecked />
                    <Label htmlFor="includeCompliance">Include Compliance Checks</Label>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowExport(false)}>
                Cancel
              </Button>
              <Button>
                <Download className="h-4 w-4 mr-2" />
                Export Data
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}

                      'use client'

import { useState } from 'react'
import { 
  Shield, 
  Download, 
  FileText, 
  RefreshCw, 
  Calendar,
  Building,
  DollarSign,
  CheckCircle,
  AlertCircle,
  XCircle,
  TrendingUp,
  TrendingDown,
  Eye,
  Settings,
  Filter,
  Search,
  IndianRupee,
  Calculator,
  PieChart,
  Target,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  MoreHorizontal,
  Copy,
  Move,
  RotateCcw,
  CheckSquare,
  Square,
  PlusCircle,
  MinusCircle,
  BookOpen,
  FileSpreadsheet,
  Mail,
  Hash,
  Percent,
  Building2,
  Car,
  Laptop,
  Briefcase,
  Users,
  ShoppingCart,
  Wrench,
  Truck,
  CreditCard,
  PiggyBank,
  Landmark,
  Coins,
  Package,
  Receipt,
  BarChart3,
  LineChart,
  Activity,
  Zap,
  Award,
  Star,
  Plus,
  Edit,
  Trash2,
  Save,
  Database,
  Globe,
  Lock,
  Unlock,
  Key,
  Tag,
  FileCheck,
  FileX,
  AlertTriangle,
  Info,
  HelpCircle,
  FolderOpen,
  File,
  Archive,
  Clock,
  CheckCircle2,
  XCircle2,
  Loader2,
  User,
  UserCheck,
  UserX,
  History,
  Timeline,
  Calendar as CalendarIcon,
  Clock3,
  Timer,
  Stopwatch,
  Hourglass,
  Play,
  Pause,
  Square as SquareIcon,
  Circle,
  Triangle,
  Hexagon,
  Octagon,
  Pentagon,
  Diamond,
  Heart,
  Star as StarIcon,
  Moon,
  Sun,
  Cloud,
  CloudRain,
  CloudSnow,
  CloudLightning,
  CloudDrizzle,
  CloudFog,
  CloudHail,
  CloudSleet,
  CloudSun,
  CloudMoon,
  CloudSunRain,
  CloudMoonRain,
  CloudSnow,
  CloudLightning,
  CloudDrizzle,
  CloudFog,
  CloudHail,
  CloudSleet,
  CloudSun,
  CloudMoon,
  CloudSunRain,
  CloudMoonRain
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'

export default function AccountValidation() {
  const [activeTab, setActiveTab] = useState('validation')
  const [showValidationReport, setShowValidationReport] = useState(false)
  const [showAuditDetails, setShowAuditDetails] = useState(false)
  const [showExport, setShowExport] = useState(false)

  const [validationFilters, setValidationFilters] = useState({
    ruleType: 'all',
    status: 'all',
    dateRange: 'all'
  })

  const [auditFilters, setAuditFilters] = useState({
    dateRange: '2024-01-01',
    endDate: '2024-12-31',
    user: 'all',
    action: 'all',
    account: 'all'
  })

  // Validation Results Data
  const validationResults = [
    { code: '1001', name: 'Cash in Hand', type: 'ASSETS', status: 'Passed', issues: 'None', lastChecked: '2024-03-20 14:30' },
    { code: '1002', name: 'HDFC Bank', type: 'ASSETS', status: 'Passed', issues: 'None', lastChecked: '2024-03-20 14:30' },
    { code: '1003', name: 'SBI Bank', type: 'ASSETS', status: 'Warning', issues: 'Missing HSN code', lastChecked: '2024-03-20 14:30' },
    { code: '1010', name: 'Inventory', type: 'ASSETS', status: 'Passed', issues: 'None', lastChecked: '2024-03-20 14:30' },
    { code: '1020', name: 'Accounts Receivable', type: 'ASSETS', status: 'Failed', issues: 'Invalid parent account', lastChecked: '2024-03-20 14:30' },
    { code: '2001', name: 'Accounts Payable', type: 'LIABILITIES', status: 'Passed', issues: 'None', lastChecked: '2024-03-20 14:30' },
    { code: '3001', name: 'Owner\'s Equity', type: 'EQUITY', status: 'Passed', issues: 'None', lastChecked: '2024-03-20 14:30' },
    { code: '4001', name: 'Sales Revenue', type: 'REVENUE', status: 'Warning', issues: 'Missing GST rate', lastChecked: '2024-03-20 14:30' },
    { code: '5001', name: 'Operating Expenses', type: 'EXPENSES', status: 'Failed', issues: 'Duplicate account code', lastChecked: '2024-03-20 14:30' }
  ]

  // Audit Trail Data
  const auditTrail = [
    { date: '2024-03-20 14:30', user: 'John Doe', action: 'Updated', account: 'Cash in Hand', details: 'Balance: ₹12,34,567', ip: '192.168.1.100' },
    { date: '2024-03-20 14:25', user: 'Jane Smith', action: 'Created', account: 'New Bank Account', details: 'HDFC Bank Account', ip: '192.168.1.101' },
    { date: '2024-03-20 14:20', user: 'Admin', action: 'Activated', account: 'Inventory', details: 'Status: Active', ip: '192.168.1.102' },
    { date: '2024-03-20 14:15', user: 'John Doe', action: 'Updated', account: 'Sales Revenue', details: 'GST Rate: 18%', ip: '192.168.1.100' },
    { date: '2024-03-20 14:10', user: 'Jane Smith', action: 'Deleted', account: 'Old Account', details: 'Account Removed', ip: '192.168.1.101' },
    { date: '2024-03-20 14:05', user: 'Admin', action: 'Created', account: 'New Expense', details: 'Operating Expenses', ip: '192.168.1.102' },
    { date: '2024-03-20 14:00', user: 'John Doe', action: 'Updated', account: 'Accounts Payable', details: 'Balance: ₹34,56,789', ip: '192.168.1.100' },
    { date: '2024-03-19 16:30', user: 'Jane Smith', action: 'Created', account: 'New Revenue', details: 'Service Revenue', ip: '192.168.1.101' },
    { date: '2024-03-19 16:25', user: 'Admin', action: 'Updated', account: 'Owner\'s Equity', details: 'Balance: ₹1,00,00,000', ip: '192.168.1.102' },
    { date: '2024-03-19 16:20', user: 'John Doe', action: 'Activated', account: 'Fixed Assets', details: 'Status: Active', ip: '192.168.1.100' }
  ]

  // Compliance Checks Data
  const complianceChecks = [
    { check: 'Chart of Accounts Structure Valid', status: 'Passed', description: 'All accounts follow proper hierarchy rules' },
    { check: 'Account Codes Follow Standard Format', status: 'Passed', description: 'All account codes are properly formatted' },
    { check: 'Parent-Child Relationships Valid', status: 'Passed', description: 'No circular references or invalid relationships' },
    { check: 'Account Types Properly Classified', status: 'Passed', description: 'All accounts have correct type assignments' },
    { check: 'GST Configuration Complete', status: 'Passed', description: 'All applicable accounts have GST settings' },
    { check: 'Opening Balances Balanced', status: 'Passed', description: 'All opening balances are properly recorded' },
    { check: 'Trial Balance Matches', status: 'Passed', description: 'Trial balance is properly balanced' },
    { check: 'Balance Sheet Balances', status: 'Passed', description: 'Balance sheet totals are correct' },
    { check: 'P&L Statement Complete', status: 'Passed', description: 'Profit & Loss statement is complete' },
    { check: 'All Required Fields Populated', status: 'Passed', description: 'All mandatory fields are filled' }
  ]

  // Helper functions
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount)
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Passed':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Passed</Badge>
      case 'Warning':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Warning</Badge>
      case 'Failed':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Failed</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Passed':
        return <CheckCircle className="h-5 w-5 text-green-600" />
      case 'Warning':
        return <AlertTriangle className="h-5 w-5 text-yellow-600" />
      case 'Failed':
        return <XCircle className="h-5 w-5 text-red-600" />
      default:
        return <Circle className="h-5 w-5 text-gray-600" />
    }
  }

  const getAccountTypeColor = (type: string) => {
    switch (type) {
      case 'ASSETS': return 'text-blue-600'
      case 'LIABILITIES': return 'text-red-600'
      case 'EQUITY': return 'text-green-600'
      case 'REVENUE': return 'text-purple-600'
      case 'EXPENSES': return 'text-orange-600'
      default: return 'text-gray-600'
    }
  }

  const getActionIcon = (action: string) => {
    switch (action) {
      case 'Created':
        return <Plus className="h-4 w-4 text-green-600" />
      case 'Updated':
        return <Edit className="h-4 w-4 text-blue-600" />
      case 'Deleted':
        return <Trash2 className="h-4 w-4 text-red-600" />
      case 'Activated':
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case 'Deactivated':
        return <XCircle className="h-4 w-4 text-red-600" />
      default:
        return <Activity className="h-4 w-4 text-gray-600" />
    }
  }

  const getActionColor = (action: string) => {
    switch (action) {
      case 'Created':
        return 'text-green-600'
      case 'Updated':
        return 'text-blue-600'
      case 'Deleted':
        return 'text-red-600'
      case 'Activated':
        return 'text-green-600'
      case 'Deactivated':
        return 'text-red-600'
      default:
        return 'text-gray-600'
    }
  }

  
  const handleDownloadclassNameh4w4mr2ExportAudit = () => {
    console.log('<Download className="h-4 w-4 mr-2" />
                        Export Audit clicked');
    // TODO: Implement <Download className="h-4 w-4 mr-2" />
                        Export Audit functionality
  };
return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                <Shield className="h-8 w-8 text-purple-600" />
                Account Validation & Audit Trail
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                📊 Financial Management &gt; 🛡️ Validation &amp; Audit &gt; 📋 Compliance &amp; History
              </p>
            </div>
            <div className="flex gap-2 items-center">
              <Button variant="outline" onClick={() => setShowValidationReport(true)}>
                <FileText className="h-4 w-4 mr-2" />
                Validation Report
              </Button>
              <Button variant="outline" onClick={() => setShowExport(true)}>
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              <Button className="bg-purple-600 hover:bg-purple-700 text-white">
                <RefreshCw className="h-4 w-4 mr-2" />
                Run Validation
              </Button>
            </div>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="validation">Validation Rules</TabsTrigger>
            <TabsTrigger value="audit">Audit Trail</TabsTrigger>
            <TabsTrigger value="compliance">Compliance</TabsTrigger>
          </TabsList>

          {/* Validation Rules Tab */}
          <TabsContent value="validation" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5 text-purple-600" />
                  Account Validation Rules
                </CardTitle>
                <CardDescription>
                  Validate account structure, relationships, and compliance
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center mb-4">
            <div className="flex gap-2 items-center">
                      <Select value={validationFilters.ruleType} onValueChange={(value) => setValidationFilters({...validationFilters, ruleType: value})}>
                        <SelectTrigger className="w-40">
                          <SelectValue placeholder="Rule Type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Rules</SelectItem>
                          <SelectItem value="code">Code</SelectItem>
                          <SelectItem value="name">Name</SelectItem>
                          <SelectItem value="hierarchy">Hierarchy</SelectItem>
                          <SelectItem value="balance">Balance</SelectItem>
                          <SelectItem value="gst">GST</SelectItem>
                        </SelectContent>
                      </Select>
                      
                      <Select value={validationFilters.status} onValueChange={(value) => setValidationFilters({...validationFilters, status: value})}>
                        <SelectTrigger className="w-40">
                          <SelectValue placeholder="Status" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Status</SelectItem>
                          <SelectItem value="passed">Passed</SelectItem>
                          <SelectItem value="warning">Warning</SelectItem>
                          <SelectItem value="failed">Failed</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex gap-2 items-center">
              <Button variant="outline">
                        <RefreshCw className="h-4 w-4 mr-2" />
                        Validate All
                      </Button>
                      <Button variant="outline">
                        <FileText className="h-4 w-4 mr-2" />
                        Generate Report
                      </Button>
                      <Button variant="outline">
                        <RefreshCw className="h-4 w-4 mr-2" />
                        Reset
                      </Button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">
                        {validationResults.filter(r => r.status === 'Passed').length}
                      </div>
                      <div className="text-sm text-gray-600">Passed</div>
                    </div>
                    <div className="text-center p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-yellow-600">
                        {validationResults.filter(r => r.status === 'Warning').length}
                      </div>
                      <div className="text-sm text-gray-600">Warnings</div>
                    </div>
                    <div className="text-center p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-red-600">
                        {validationResults.filter(r => r.status === 'Failed').length}
                      </div>
                      <div className="text-sm text-gray-600">Failed</div>
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-3 px-4 font-semibold">Account Code</th>
                          <th className="text-left py-3 px-4 font-semibold">Account Name</th>
                          <th className="text-left py-3 px-4 font-semibold">Type</th>
                          <th className="text-left py-3 px-4 font-semibold">Status</th>
                          <th className="text-left py-3 px-4 font-semibold">Issues</th>
                          <th className="text-left py-3 px-4 font-semibold">Last Checked</th>
                          <th className="text-left py-3 px-4 font-semibold">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {validationResults.map((result, index) => (
                          <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                            <td className="py-3 px-4 font-mono text-sm">{result.code}</td>
                            <td className="py-3 px-4">{result.name}</td>
                            <td className="py-3 px-4">
                              <span className={`font-medium ${getAccountTypeColor(result.type)}`}>
                                {result.type}
                              </span>
                            </td>
                            <td className="py-3 px-4">
                              <div className="flex items-center gap-2">
                                {getStatusIcon(result.status)}
                                {getStatusBadge(result.status)}
                              </div>
                            </td>
                            <td className="py-3 px-4 text-sm text-gray-600">{result.issues}</td>
                            <td className="py-3 px-4 text-sm text-gray-500">{result.lastChecked}</td>
                            <td className="py-3 px-4">
                              <div className="flex gap-2 items-center">
              <Button variant="ghost" size="sm">
                                  <Eye className="h-4 w-4" />
                                </Button>
                                <Button variant="ghost" size="sm">
                                  <Edit className="h-4 w-4" />
                                </Button>
                                <Button variant="ghost" size="sm">
                                  <RefreshCw className="h-4 w-4" />
                                </Button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Audit Trail Tab */}
          <TabsContent value="audit" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <History className="h-5 w-5 text-blue-600" />
                  Account Audit Trail
                </CardTitle>
                <CardDescription>
                  Complete history of all account changes and activities
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center mb-4">
            <div className="flex gap-2 items-center">
                      <Input
                        type="date"
                        value={auditFilters.dateRange}
                        onChange={(e) => setAuditFilters({...auditFilters, dateRange: e.target.value})}
                        className="w-40"
                      />
                      <Input
                        type="date"
                        value={auditFilters.endDate}
                        onChange={(e) => setAuditFilters({...auditFilters, endDate: e.target.value})}
                        className="w-40"
                      />
                      <Select value={auditFilters.user} onValueChange={(value) => setAuditFilters({...auditFilters, user: value})}>
                        <SelectTrigger className="w-40">
                          <SelectValue placeholder="User" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Users</SelectItem>
                          <SelectItem value="john">John Doe</SelectItem>
                          <SelectItem value="jane">Jane Smith</SelectItem>
                          <SelectItem value="admin">Admin</SelectItem>
                        </SelectContent>
                      </Select>
                      <Select value={auditFilters.action} onValueChange={(value) => setAuditFilters({...auditFilters, action: value})}>
                        <SelectTrigger className="w-40">
                          <SelectValue placeholder="Action" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Actions</SelectItem>
                          <SelectItem value="created">Created</SelectItem>
                          <SelectItem value="updated">Updated</SelectItem>
                          <SelectItem value="deleted">Deleted</SelectItem>
                          <SelectItem value="activated">Activated</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex gap-2 items-center">
              <Button variant="outline">
                        <Search className="h-4 w-4 mr-2" />
                        Search
                      </Button>
                      <Button variant="outline">
                        <RefreshCw className="h-4 w-4 mr-2" />
                        Reset
                      </Button>
                      <Buttonvariant="outline" onClick={handleDownloadclassNameh4w4mr2ExportAudit}>
                        <Download className="h-4 w-4 mr-2" />
                        Export Audit
                      </Button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                    <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">
                        {auditTrail.length}
                      </div>
                      <div className="text-sm text-gray-600">Total Activities</div>
                    </div>
                    <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">
                        {auditTrail.filter(a => a.action === 'Created').length}
                      </div>
                      <div className="text-sm text-gray-600">Created</div>
                    </div>
                    <div className="text-center p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-yellow-600">
                        {auditTrail.filter(a => a.action === 'Updated').length}
                      </div>
                      <div className="text-sm text-gray-600">Updated</div>
                    </div>
                    <div className="text-center p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-red-600">
                        {auditTrail.filter(a => a.action === 'Deleted').length}
                      </div>
                      <div className="text-sm text-gray-600">Deleted</div>
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-3 px-4 font-semibold">Date/Time</th>
                          <th className="text-left py-3 px-4 font-semibold">User</th>
                          <th className="text-left py-3 px-4 font-semibold">Action</th>
                          <th className="text-left py-3 px-4 font-semibold">Account</th>
                          <th className="text-left py-3 px-4 font-semibold">Details</th>
                          <th className="text-left py-3 px-4 font-semibold">IP Address</th>
                          <th className="text-left py-3 px-4 font-semibold">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {auditTrail.map((item, index) => (
                          <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                            <td className="py-3 px-4 font-mono text-sm">{item.date}</td>
                            <td className="py-3 px-4">
                              <div className="flex items-center gap-2">
                                <User className="h-4 w-4 text-gray-500" />
                                {item.user}
                              </div>
                            </td>
                            <td className="py-3 px-4">
                              <div className="flex items-center gap-2">
                                {getActionIcon(item.action)}
                                <span className={`font-medium ${getActionColor(item.action)}`}>
                                  {item.action}
                                </span>
                              </div>
                            </td>
                            <td className="py-3 px-4 font-medium">{item.account}</td>
                            <td className="py-3 px-4 text-sm text-gray-600">{item.details}</td>
                            <td className="py-3 px-4 font-mono text-sm text-gray-500">{item.ip}</td>
                            <td className="py-3 px-4">
                              <div className="flex gap-2 items-center">
              <Button variant="ghost" size="sm">
                                  <Eye className="h-4 w-4" />
                                </Button>
                                <Button variant="ghost" size="sm">
                                  <Download className="h-4 w-4" />
                                </Button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Compliance Tab */}
          <TabsContent value="compliance" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  Compliance Checks
                </CardTitle>
                <CardDescription>
                  Verify compliance with accounting standards and regulations
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">
                        {complianceChecks.filter(c => c.status === 'Passed').length}
                      </div>
                      <div className="text-sm text-gray-600">Passed Checks</div>
                    </div>
                    <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">
                        {complianceChecks.length}
                      </div>
                      <div className="text-sm text-gray-600">Total Checks</div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {complianceChecks.map((check, index) => (
                      <div key={index} className="flex items-start gap-3 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                        <div className="flex-1">
                          <div className="font-medium text-gray-900 dark:text-white">{check.check}</div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">{check.description}</div>
                        </div>
                        <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                          {check.status}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Validation Report Dialog */}
        <Dialog open={showValidationReport} onOpenChange={setShowValidationReport}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-purple-600" />
                Validation Report
              </DialogTitle>
              <DialogDescription>
                Detailed validation report with all checks and results
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">
                    {validationResults.filter(r => r.status === 'Passed').length}
                  </div>
                  <div className="text-sm text-gray-600">Passed</div>
                </div>
                <div className="text-center p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                  <div className="text-2xl font-bold text-yellow-600">
                    {validationResults.filter(r => r.status === 'Warning').length}
                  </div>
                  <div className="text-sm text-gray-600">Warnings</div>
                </div>
                <div className="text-center p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                  <div className="text-2xl font-bold text-red-600">
                    {validationResults.filter(r => r.status === 'Failed').length}
                  </div>
                  <div className="text-sm text-gray-600">Failed</div>
                </div>
              </div>
              
              <div className="space-y-3">
                <h4 className="font-semibold">Validation Summary</h4>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Total Accounts Validated:</span>
                    <span className="font-semibold">{validationResults.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Passed:</span>
                    <span className="font-semibold text-green-600">
                      {validationResults.filter(r => r.status === 'Passed').length}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Warnings:</span>
                    <span className="font-semibold text-yellow-600">
                      {validationResults.filter(r => r.status === 'Warning').length}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Failed:</span>
                    <span className="font-semibold text-red-600">
                      {validationResults.filter(r => r.status === 'Failed').length}
                    </span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowValidationReport(false)}>
                Close
              </Button>
              <Button>
                <Download className="h-4 w-4 mr-2" />
                Export Report
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Export Dialog */}
        <Dialog open={showExport} onOpenChange={setShowExport}>
          <DialogContent className="max-w-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Download className="h-5 w-5 text-purple-600" />
                Export Data
              </DialogTitle>
              <DialogDescription>
                Choose export format and options for validation and audit data
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div>
                <Label htmlFor="exportFormat">Export Format</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select format" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="excel">Excel (.xlsx)</SelectItem>
                    <SelectItem value="pdf">PDF (.pdf)</SelectItem>
                    <SelectItem value="csv">CSV (.csv)</SelectItem>
                    <SelectItem value="json">JSON (.json)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label>Export Options</Label>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeValidation" defaultChecked />
                    <Label htmlFor="includeValidation">Include Validation Results</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeAudit" defaultChecked />
                    <Label htmlFor="includeAudit">Include Audit Trail</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeCompliance" defaultChecked />
                    <Label htmlFor="includeCompliance">Include Compliance Checks</Label>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowExport(false)}>
                Cancel
              </Button>
              <Button>
                <Download className="h-4 w-4 mr-2" />
                Export Data
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}

                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                    <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">
                        {auditTrail.length}
                      </div>
                      <div className="text-sm text-gray-600">Total Activities</div>
                    </div>
                    <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">
                        {auditTrail.filter(a => a.action === 'Created').length}
                      </div>
                      <div className="text-sm text-gray-600">Created</div>
                    </div>
                    <div className="text-center p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-yellow-600">
                        {auditTrail.filter(a => a.action === 'Updated').length}
                      </div>
                      <div className="text-sm text-gray-600">Updated</div>
                    </div>
                    <div className="text-center p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-red-600">
                        {auditTrail.filter(a => a.action === 'Deleted').length}
                      </div>
                      <div className="text-sm text-gray-600">Deleted</div>
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-3 px-4 font-semibold">Date/Time</th>
                          <th className="text-left py-3 px-4 font-semibold">User</th>
                          <th className="text-left py-3 px-4 font-semibold">Action</th>
                          <th className="text-left py-3 px-4 font-semibold">Account</th>
                          <th className="text-left py-3 px-4 font-semibold">Details</th>
                          <th className="text-left py-3 px-4 font-semibold">IP Address</th>
                          <th className="text-left py-3 px-4 font-semibold">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {auditTrail.map((item, index) => (
                          <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                            <td className="py-3 px-4 font-mono text-sm">{item.date}</td>
                            <td className="py-3 px-4">
                              <div className="flex items-center gap-2">
                                <User className="h-4 w-4 text-gray-500" />
                                {item.user}
                              </div>
                            </td>
                            <td className="py-3 px-4">
                              <div className="flex items-center gap-2">
                                {getActionIcon(item.action)}
                                <span className={`font-medium ${getActionColor(item.action)}`}>
                                  {item.action}
                                </span>
                              </div>
                            </td>
                            <td className="py-3 px-4 font-medium">{item.account}</td>
                            <td className="py-3 px-4 text-sm text-gray-600">{item.details}</td>
                            <td className="py-3 px-4 font-mono text-sm text-gray-500">{item.ip}</td>
                            <td className="py-3 px-4">
                              <div className="flex gap-2 items-center">
              'use client'

import { useState } from 'react'
import { 
  Shield, 
  Download, 
  FileText, 
  RefreshCw, 
  Calendar,
  Building,
  DollarSign,
  CheckCircle,
  AlertCircle,
  XCircle,
  TrendingUp,
  TrendingDown,
  Eye,
  Settings,
  Filter,
  Search,
  IndianRupee,
  Calculator,
  PieChart,
  Target,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  MoreHorizontal,
  Copy,
  Move,
  RotateCcw,
  CheckSquare,
  Square,
  PlusCircle,
  MinusCircle,
  BookOpen,
  FileSpreadsheet,
  Mail,
  Hash,
  Percent,
  Building2,
  Car,
  Laptop,
  Briefcase,
  Users,
  ShoppingCart,
  Wrench,
  Truck,
  CreditCard,
  PiggyBank,
  Landmark,
  Coins,
  Package,
  Receipt,
  BarChart3,
  LineChart,
  Activity,
  Zap,
  Award,
  Star,
  Plus,
  Edit,
  Trash2,
  Save,
  Database,
  Globe,
  Lock,
  Unlock,
  Key,
  Tag,
  FileCheck,
  FileX,
  AlertTriangle,
  Info,
  HelpCircle,
  FolderOpen,
  File,
  Archive,
  Clock,
  CheckCircle2,
  XCircle2,
  Loader2,
  User,
  UserCheck,
  UserX,
  History,
  Timeline,
  Calendar as CalendarIcon,
  Clock3,
  Timer,
  Stopwatch,
  Hourglass,
  Play,
  Pause,
  Square as SquareIcon,
  Circle,
  Triangle,
  Hexagon,
  Octagon,
  Pentagon,
  Diamond,
  Heart,
  Star as StarIcon,
  Moon,
  Sun,
  Cloud,
  CloudRain,
  CloudSnow,
  CloudLightning,
  CloudDrizzle,
  CloudFog,
  CloudHail,
  CloudSleet,
  CloudSun,
  CloudMoon,
  CloudSunRain,
  CloudMoonRain,
  CloudSnow,
  CloudLightning,
  CloudDrizzle,
  CloudFog,
  CloudHail,
  CloudSleet,
  CloudSun,
  CloudMoon,
  CloudSunRain,
  CloudMoonRain
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'

export default function AccountValidation() {
  const [activeTab, setActiveTab] = useState('validation')
  const [showValidationReport, setShowValidationReport] = useState(false)
  const [showAuditDetails, setShowAuditDetails] = useState(false)
  const [showExport, setShowExport] = useState(false)

  const [validationFilters, setValidationFilters] = useState({
    ruleType: 'all',
    status: 'all',
    dateRange: 'all'
  })

  const [auditFilters, setAuditFilters] = useState({
    dateRange: '2024-01-01',
    endDate: '2024-12-31',
    user: 'all',
    action: 'all',
    account: 'all'
  })

  // Validation Results Data
  const validationResults = [
    { code: '1001', name: 'Cash in Hand', type: 'ASSETS', status: 'Passed', issues: 'None', lastChecked: '2024-03-20 14:30' },
    { code: '1002', name: 'HDFC Bank', type: 'ASSETS', status: 'Passed', issues: 'None', lastChecked: '2024-03-20 14:30' },
    { code: '1003', name: 'SBI Bank', type: 'ASSETS', status: 'Warning', issues: 'Missing HSN code', lastChecked: '2024-03-20 14:30' },
    { code: '1010', name: 'Inventory', type: 'ASSETS', status: 'Passed', issues: 'None', lastChecked: '2024-03-20 14:30' },
    { code: '1020', name: 'Accounts Receivable', type: 'ASSETS', status: 'Failed', issues: 'Invalid parent account', lastChecked: '2024-03-20 14:30' },
    { code: '2001', name: 'Accounts Payable', type: 'LIABILITIES', status: 'Passed', issues: 'None', lastChecked: '2024-03-20 14:30' },
    { code: '3001', name: 'Owner\'s Equity', type: 'EQUITY', status: 'Passed', issues: 'None', lastChecked: '2024-03-20 14:30' },
    { code: '4001', name: 'Sales Revenue', type: 'REVENUE', status: 'Warning', issues: 'Missing GST rate', lastChecked: '2024-03-20 14:30' },
    { code: '5001', name: 'Operating Expenses', type: 'EXPENSES', status: 'Failed', issues: 'Duplicate account code', lastChecked: '2024-03-20 14:30' }
  ]

  // Audit Trail Data
  const auditTrail = [
    { date: '2024-03-20 14:30', user: 'John Doe', action: 'Updated', account: 'Cash in Hand', details: 'Balance: ₹12,34,567', ip: '192.168.1.100' },
    { date: '2024-03-20 14:25', user: 'Jane Smith', action: 'Created', account: 'New Bank Account', details: 'HDFC Bank Account', ip: '192.168.1.101' },
    { date: '2024-03-20 14:20', user: 'Admin', action: 'Activated', account: 'Inventory', details: 'Status: Active', ip: '192.168.1.102' },
    { date: '2024-03-20 14:15', user: 'John Doe', action: 'Updated', account: 'Sales Revenue', details: 'GST Rate: 18%', ip: '192.168.1.100' },
    { date: '2024-03-20 14:10', user: 'Jane Smith', action: 'Deleted', account: 'Old Account', details: 'Account Removed', ip: '192.168.1.101' },
    { date: '2024-03-20 14:05', user: 'Admin', action: 'Created', account: 'New Expense', details: 'Operating Expenses', ip: '192.168.1.102' },
    { date: '2024-03-20 14:00', user: 'John Doe', action: 'Updated', account: 'Accounts Payable', details: 'Balance: ₹34,56,789', ip: '192.168.1.100' },
    { date: '2024-03-19 16:30', user: 'Jane Smith', action: 'Created', account: 'New Revenue', details: 'Service Revenue', ip: '192.168.1.101' },
    { date: '2024-03-19 16:25', user: 'Admin', action: 'Updated', account: 'Owner\'s Equity', details: 'Balance: ₹1,00,00,000', ip: '192.168.1.102' },
    { date: '2024-03-19 16:20', user: 'John Doe', action: 'Activated', account: 'Fixed Assets', details: 'Status: Active', ip: '192.168.1.100' }
  ]

  // Compliance Checks Data
  const complianceChecks = [
    { check: 'Chart of Accounts Structure Valid', status: 'Passed', description: 'All accounts follow proper hierarchy rules' },
    { check: 'Account Codes Follow Standard Format', status: 'Passed', description: 'All account codes are properly formatted' },
    { check: 'Parent-Child Relationships Valid', status: 'Passed', description: 'No circular references or invalid relationships' },
    { check: 'Account Types Properly Classified', status: 'Passed', description: 'All accounts have correct type assignments' },
    { check: 'GST Configuration Complete', status: 'Passed', description: 'All applicable accounts have GST settings' },
    { check: 'Opening Balances Balanced', status: 'Passed', description: 'All opening balances are properly recorded' },
    { check: 'Trial Balance Matches', status: 'Passed', description: 'Trial balance is properly balanced' },
    { check: 'Balance Sheet Balances', status: 'Passed', description: 'Balance sheet totals are correct' },
    { check: 'P&L Statement Complete', status: 'Passed', description: 'Profit & Loss statement is complete' },
    { check: 'All Required Fields Populated', status: 'Passed', description: 'All mandatory fields are filled' }
  ]

  // Helper functions
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount)
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Passed':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Passed</Badge>
      case 'Warning':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Warning</Badge>
      case 'Failed':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Failed</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Passed':
        return <CheckCircle className="h-5 w-5 text-green-600" />
      case 'Warning':
        return <AlertTriangle className="h-5 w-5 text-yellow-600" />
      case 'Failed':
        return <XCircle className="h-5 w-5 text-red-600" />
      default:
        return <Circle className="h-5 w-5 text-gray-600" />
    }
  }

  const getAccountTypeColor = (type: string) => {
    switch (type) {
      case 'ASSETS': return 'text-blue-600'
      case 'LIABILITIES': return 'text-red-600'
      case 'EQUITY': return 'text-green-600'
      case 'REVENUE': return 'text-purple-600'
      case 'EXPENSES': return 'text-orange-600'
      default: return 'text-gray-600'
    }
  }

  const getActionIcon = (action: string) => {
    switch (action) {
      case 'Created':
        return <Plus className="h-4 w-4 text-green-600" />
      case 'Updated':
        return <Edit className="h-4 w-4 text-blue-600" />
      case 'Deleted':
        return <Trash2 className="h-4 w-4 text-red-600" />
      case 'Activated':
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case 'Deactivated':
        return <XCircle className="h-4 w-4 text-red-600" />
      default:
        return <Activity className="h-4 w-4 text-gray-600" />
    }
  }

  const getActionColor = (action: string) => {
    switch (action) {
      case 'Created':
        return 'text-green-600'
      case 'Updated':
        return 'text-blue-600'
      case 'Deleted':
        return 'text-red-600'
      case 'Activated':
        return 'text-green-600'
      case 'Deactivated':
        return 'text-red-600'
      default:
        return 'text-gray-600'
    }
  }

  
  const handleEyeclassNameh4w4 = () => {
    console.log('<Eye className="h-4 w-4" /> clicked');
    // TODO: Implement <Eye className="h-4 w-4" /> functionality
  };
return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                <Shield className="h-8 w-8 text-purple-600" />
                Account Validation & Audit Trail
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                📊 Financial Management &gt; 🛡️ Validation &amp; Audit &gt; 📋 Compliance &amp; History
              </p>
            </div>
            <div className="flex gap-2 items-center">
              <Button variant="outline" onClick={() => setShowValidationReport(true)}>
                <FileText className="h-4 w-4 mr-2" />
                Validation Report
              </Button>
              <Button variant="outline" onClick={() => setShowExport(true)}>
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              <Button className="bg-purple-600 hover:bg-purple-700 text-white">
                <RefreshCw className="h-4 w-4 mr-2" />
                Run Validation
              </Button>
            </div>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="validation">Validation Rules</TabsTrigger>
            <TabsTrigger value="audit">Audit Trail</TabsTrigger>
            <TabsTrigger value="compliance">Compliance</TabsTrigger>
          </TabsList>

          {/* Validation Rules Tab */}
          <TabsContent value="validation" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5 text-purple-600" />
                  Account Validation Rules
                </CardTitle>
                <CardDescription>
                  Validate account structure, relationships, and compliance
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center mb-4">
            <div className="flex gap-2 items-center">
                      <Select value={validationFilters.ruleType} onValueChange={(value) => setValidationFilters({...validationFilters, ruleType: value})}>
                        <SelectTrigger className="w-40">
                          <SelectValue placeholder="Rule Type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Rules</SelectItem>
                          <SelectItem value="code">Code</SelectItem>
                          <SelectItem value="name">Name</SelectItem>
                          <SelectItem value="hierarchy">Hierarchy</SelectItem>
                          <SelectItem value="balance">Balance</SelectItem>
                          <SelectItem value="gst">GST</SelectItem>
                        </SelectContent>
                      </Select>
                      
                      <Select value={validationFilters.status} onValueChange={(value) => setValidationFilters({...validationFilters, status: value})}>
                        <SelectTrigger className="w-40">
                          <SelectValue placeholder="Status" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Status</SelectItem>
                          <SelectItem value="passed">Passed</SelectItem>
                          <SelectItem value="warning">Warning</SelectItem>
                          <SelectItem value="failed">Failed</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex gap-2 items-center">
              <Button variant="outline">
                        <RefreshCw className="h-4 w-4 mr-2" />
                        Validate All
                      </Button>
                      <Button variant="outline">
                        <FileText className="h-4 w-4 mr-2" />
                        Generate Report
                      </Button>
                      <Button variant="outline">
                        <RefreshCw className="h-4 w-4 mr-2" />
                        Reset
                      </Button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">
                        {validationResults.filter(r => r.status === 'Passed').length}
                      </div>
                      <div className="text-sm text-gray-600">Passed</div>
                    </div>
                    <div className="text-center p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-yellow-600">
                        {validationResults.filter(r => r.status === 'Warning').length}
                      </div>
                      <div className="text-sm text-gray-600">Warnings</div>
                    </div>
                    <div className="text-center p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-red-600">
                        {validationResults.filter(r => r.status === 'Failed').length}
                      </div>
                      <div className="text-sm text-gray-600">Failed</div>
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-3 px-4 font-semibold">Account Code</th>
                          <th className="text-left py-3 px-4 font-semibold">Account Name</th>
                          <th className="text-left py-3 px-4 font-semibold">Type</th>
                          <th className="text-left py-3 px-4 font-semibold">Status</th>
                          <th className="text-left py-3 px-4 font-semibold">Issues</th>
                          <th className="text-left py-3 px-4 font-semibold">Last Checked</th>
                          <th className="text-left py-3 px-4 font-semibold">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {validationResults.map((result, index) => (
                          <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                            <td className="py-3 px-4 font-mono text-sm">{result.code}</td>
                            <td className="py-3 px-4">{result.name}</td>
                            <td className="py-3 px-4">
                              <span className={`font-medium ${getAccountTypeColor(result.type)}`}>
                                {result.type}
                              </span>
                            </td>
                            <td className="py-3 px-4">
                              <div className="flex items-center gap-2">
                                {getStatusIcon(result.status)}
                                {getStatusBadge(result.status)}
                              </div>
                            </td>
                            <td className="py-3 px-4 text-sm text-gray-600">{result.issues}</td>
                            <td className="py-3 px-4 text-sm text-gray-500">{result.lastChecked}</td>
                            <td className="py-3 px-4">
                              <div className="flex gap-2 items-center">
              <Buttonvariant="ghost" size="sm" onClick={handleEyeclassNameh4w4}>
                                  <Eye className="h-4 w-4" />
                                </Button>
                                <Button variant="ghost" size="sm">
                                  <Edit className="h-4 w-4" />
                                </Button>
                                <Button variant="ghost" size="sm">
                                  <RefreshCw className="h-4 w-4" />
                                </Button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Audit Trail Tab */}
          <TabsContent value="audit" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <History className="h-5 w-5 text-blue-600" />
                  Account Audit Trail
                </CardTitle>
                <CardDescription>
                  Complete history of all account changes and activities
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center mb-4">
            <div className="flex gap-2 items-center">
                      <Input
                        type="date"
                        value={auditFilters.dateRange}
                        onChange={(e) => setAuditFilters({...auditFilters, dateRange: e.target.value})}
                        className="w-40"
                      />
                      <Input
                        type="date"
                        value={auditFilters.endDate}
                        onChange={(e) => setAuditFilters({...auditFilters, endDate: e.target.value})}
                        className="w-40"
                      />
                      <Select value={auditFilters.user} onValueChange={(value) => setAuditFilters({...auditFilters, user: value})}>
                        <SelectTrigger className="w-40">
                          <SelectValue placeholder="User" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Users</SelectItem>
                          <SelectItem value="john">John Doe</SelectItem>
                          <SelectItem value="jane">Jane Smith</SelectItem>
                          <SelectItem value="admin">Admin</SelectItem>
                        </SelectContent>
                      </Select>
                      <Select value={auditFilters.action} onValueChange={(value) => setAuditFilters({...auditFilters, action: value})}>
                        <SelectTrigger className="w-40">
                          <SelectValue placeholder="Action" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Actions</SelectItem>
                          <SelectItem value="created">Created</SelectItem>
                          <SelectItem value="updated">Updated</SelectItem>
                          <SelectItem value="deleted">Deleted</SelectItem>
                          <SelectItem value="activated">Activated</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex gap-2 items-center">
              <Button variant="outline">
                        <Search className="h-4 w-4 mr-2" />
                        Search
                      </Button>
                      <Button variant="outline">
                        <RefreshCw className="h-4 w-4 mr-2" />
                        Reset
                      </Button>
                      <Button variant="outline">
                        <Download className="h-4 w-4 mr-2" />
                        Export Audit
                      </Button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                    <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">
                        {auditTrail.length}
                      </div>
                      <div className="text-sm text-gray-600">Total Activities</div>
                    </div>
                    <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">
                        {auditTrail.filter(a => a.action === 'Created').length}
                      </div>
                      <div className="text-sm text-gray-600">Created</div>
                    </div>
                    <div className="text-center p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-yellow-600">
                        {auditTrail.filter(a => a.action === 'Updated').length}
                      </div>
                      <div className="text-sm text-gray-600">Updated</div>
                    </div>
                    <div className="text-center p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-red-600">
                        {auditTrail.filter(a => a.action === 'Deleted').length}
                      </div>
                      <div className="text-sm text-gray-600">Deleted</div>
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-3 px-4 font-semibold">Date/Time</th>
                          <th className="text-left py-3 px-4 font-semibold">User</th>
                          <th className="text-left py-3 px-4 font-semibold">Action</th>
                          <th className="text-left py-3 px-4 font-semibold">Account</th>
                          <th className="text-left py-3 px-4 font-semibold">Details</th>
                          <th className="text-left py-3 px-4 font-semibold">IP Address</th>
                          <th className="text-left py-3 px-4 font-semibold">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {auditTrail.map((item, index) => (
                          <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                            <td className="py-3 px-4 font-mono text-sm">{item.date}</td>
                            <td className="py-3 px-4">
                              <div className="flex items-center gap-2">
                                <User className="h-4 w-4 text-gray-500" />
                                {item.user}
                              </div>
                            </td>
                            <td className="py-3 px-4">
                              <div className="flex items-center gap-2">
                                {getActionIcon(item.action)}
                                <span className={`font-medium ${getActionColor(item.action)}`}>
                                  {item.action}
                                </span>
                              </div>
                            </td>
                            <td className="py-3 px-4 font-medium">{item.account}</td>
                            <td className="py-3 px-4 text-sm text-gray-600">{item.details}</td>
                            <td className="py-3 px-4 font-mono text-sm text-gray-500">{item.ip}</td>
                            <td className="py-3 px-4">
                              <div className="flex gap-2 items-center">
              <Button variant="ghost" size="sm">
                                  <Eye className="h-4 w-4" />
                                </Button>
                                <Button variant="ghost" size="sm">
                                  <Download className="h-4 w-4" />
                                </Button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Compliance Tab */}
          <TabsContent value="compliance" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  Compliance Checks
                </CardTitle>
                <CardDescription>
                  Verify compliance with accounting standards and regulations
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">
                        {complianceChecks.filter(c => c.status === 'Passed').length}
                      </div>
                      <div className="text-sm text-gray-600">Passed Checks</div>
                    </div>
                    <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">
                        {complianceChecks.length}
                      </div>
                      <div className="text-sm text-gray-600">Total Checks</div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {complianceChecks.map((check, index) => (
                      <div key={index} className="flex items-start gap-3 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                        <div className="flex-1">
                          <div className="font-medium text-gray-900 dark:text-white">{check.check}</div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">{check.description}</div>
                        </div>
                        <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                          {check.status}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Validation Report Dialog */}
        <Dialog open={showValidationReport} onOpenChange={setShowValidationReport}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-purple-600" />
                Validation Report
              </DialogTitle>
              <DialogDescription>
                Detailed validation report with all checks and results
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">
                    {validationResults.filter(r => r.status === 'Passed').length}
                  </div>
                  <div className="text-sm text-gray-600">Passed</div>
                </div>
                <div className="text-center p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                  <div className="text-2xl font-bold text-yellow-600">
                    {validationResults.filter(r => r.status === 'Warning').length}
                  </div>
                  <div className="text-sm text-gray-600">Warnings</div>
                </div>
                <div className="text-center p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                  <div className="text-2xl font-bold text-red-600">
                    {validationResults.filter(r => r.status === 'Failed').length}
                  </div>
                  <div className="text-sm text-gray-600">Failed</div>
                </div>
              </div>
              
              <div className="space-y-3">
                <h4 className="font-semibold">Validation Summary</h4>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Total Accounts Validated:</span>
                    <span className="font-semibold">{validationResults.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Passed:</span>
                    <span className="font-semibold text-green-600">
                      {validationResults.filter(r => r.status === 'Passed').length}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Warnings:</span>
                    <span className="font-semibold text-yellow-600">
                      {validationResults.filter(r => r.status === 'Warning').length}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Failed:</span>
                    <span className="font-semibold text-red-600">
                      {validationResults.filter(r => r.status === 'Failed').length}
                    </span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowValidationReport(false)}>
                Close
              </Button>
              <Button>
                <Download className="h-4 w-4 mr-2" />
                Export Report
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Export Dialog */}
        <Dialog open={showExport} onOpenChange={setShowExport}>
          <DialogContent className="max-w-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Download className="h-5 w-5 text-purple-600" />
                Export Data
              </DialogTitle>
              <DialogDescription>
                Choose export format and options for validation and audit data
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div>
                <Label htmlFor="exportFormat">Export Format</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select format" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="excel">Excel (.xlsx)</SelectItem>
                    <SelectItem value="pdf">PDF (.pdf)</SelectItem>
                    <SelectItem value="csv">CSV (.csv)</SelectItem>
                    <SelectItem value="json">JSON (.json)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label>Export Options</Label>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeValidation" defaultChecked />
                    <Label htmlFor="includeValidation">Include Validation Results</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeAudit" defaultChecked />
                    <Label htmlFor="includeAudit">Include Audit Trail</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeCompliance" defaultChecked />
                    <Label htmlFor="includeCompliance">Include Compliance Checks</Label>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowExport(false)}>
                Cancel
              </Button>
              <Button>
                <Download className="h-4 w-4 mr-2" />
                Export Data
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}

                                'use client'

import { useState } from 'react'
import { 
  Shield, 
  Download, 
  FileText, 
  RefreshCw, 
  Calendar,
  Building,
  DollarSign,
  CheckCircle,
  AlertCircle,
  XCircle,
  TrendingUp,
  TrendingDown,
  Eye,
  Settings,
  Filter,
  Search,
  IndianRupee,
  Calculator,
  PieChart,
  Target,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  MoreHorizontal,
  Copy,
  Move,
  RotateCcw,
  CheckSquare,
  Square,
  PlusCircle,
  MinusCircle,
  BookOpen,
  FileSpreadsheet,
  Mail,
  Hash,
  Percent,
  Building2,
  Car,
  Laptop,
  Briefcase,
  Users,
  ShoppingCart,
  Wrench,
  Truck,
  CreditCard,
  PiggyBank,
  Landmark,
  Coins,
  Package,
  Receipt,
  BarChart3,
  LineChart,
  Activity,
  Zap,
  Award,
  Star,
  Plus,
  Edit,
  Trash2,
  Save,
  Database,
  Globe,
  Lock,
  Unlock,
  Key,
  Tag,
  FileCheck,
  FileX,
  AlertTriangle,
  Info,
  HelpCircle,
  FolderOpen,
  File,
  Archive,
  Clock,
  CheckCircle2,
  XCircle2,
  Loader2,
  User,
  UserCheck,
  UserX,
  History,
  Timeline,
  Calendar as CalendarIcon,
  Clock3,
  Timer,
  Stopwatch,
  Hourglass,
  Play,
  Pause,
  Square as SquareIcon,
  Circle,
  Triangle,
  Hexagon,
  Octagon,
  Pentagon,
  Diamond,
  Heart,
  Star as StarIcon,
  Moon,
  Sun,
  Cloud,
  CloudRain,
  CloudSnow,
  CloudLightning,
  CloudDrizzle,
  CloudFog,
  CloudHail,
  CloudSleet,
  CloudSun,
  CloudMoon,
  CloudSunRain,
  CloudMoonRain,
  CloudSnow,
  CloudLightning,
  CloudDrizzle,
  CloudFog,
  CloudHail,
  CloudSleet,
  CloudSun,
  CloudMoon,
  CloudSunRain,
  CloudMoonRain
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'

export default function AccountValidation() {
  const [activeTab, setActiveTab] = useState('validation')
  const [showValidationReport, setShowValidationReport] = useState(false)
  const [showAuditDetails, setShowAuditDetails] = useState(false)
  const [showExport, setShowExport] = useState(false)

  const [validationFilters, setValidationFilters] = useState({
    ruleType: 'all',
    status: 'all',
    dateRange: 'all'
  })

  const [auditFilters, setAuditFilters] = useState({
    dateRange: '2024-01-01',
    endDate: '2024-12-31',
    user: 'all',
    action: 'all',
    account: 'all'
  })

  // Validation Results Data
  const validationResults = [
    { code: '1001', name: 'Cash in Hand', type: 'ASSETS', status: 'Passed', issues: 'None', lastChecked: '2024-03-20 14:30' },
    { code: '1002', name: 'HDFC Bank', type: 'ASSETS', status: 'Passed', issues: 'None', lastChecked: '2024-03-20 14:30' },
    { code: '1003', name: 'SBI Bank', type: 'ASSETS', status: 'Warning', issues: 'Missing HSN code', lastChecked: '2024-03-20 14:30' },
    { code: '1010', name: 'Inventory', type: 'ASSETS', status: 'Passed', issues: 'None', lastChecked: '2024-03-20 14:30' },
    { code: '1020', name: 'Accounts Receivable', type: 'ASSETS', status: 'Failed', issues: 'Invalid parent account', lastChecked: '2024-03-20 14:30' },
    { code: '2001', name: 'Accounts Payable', type: 'LIABILITIES', status: 'Passed', issues: 'None', lastChecked: '2024-03-20 14:30' },
    { code: '3001', name: 'Owner\'s Equity', type: 'EQUITY', status: 'Passed', issues: 'None', lastChecked: '2024-03-20 14:30' },
    { code: '4001', name: 'Sales Revenue', type: 'REVENUE', status: 'Warning', issues: 'Missing GST rate', lastChecked: '2024-03-20 14:30' },
    { code: '5001', name: 'Operating Expenses', type: 'EXPENSES', status: 'Failed', issues: 'Duplicate account code', lastChecked: '2024-03-20 14:30' }
  ]

  // Audit Trail Data
  const auditTrail = [
    { date: '2024-03-20 14:30', user: 'John Doe', action: 'Updated', account: 'Cash in Hand', details: 'Balance: ₹12,34,567', ip: '192.168.1.100' },
    { date: '2024-03-20 14:25', user: 'Jane Smith', action: 'Created', account: 'New Bank Account', details: 'HDFC Bank Account', ip: '192.168.1.101' },
    { date: '2024-03-20 14:20', user: 'Admin', action: 'Activated', account: 'Inventory', details: 'Status: Active', ip: '192.168.1.102' },
    { date: '2024-03-20 14:15', user: 'John Doe', action: 'Updated', account: 'Sales Revenue', details: 'GST Rate: 18%', ip: '192.168.1.100' },
    { date: '2024-03-20 14:10', user: 'Jane Smith', action: 'Deleted', account: 'Old Account', details: 'Account Removed', ip: '192.168.1.101' },
    { date: '2024-03-20 14:05', user: 'Admin', action: 'Created', account: 'New Expense', details: 'Operating Expenses', ip: '192.168.1.102' },
    { date: '2024-03-20 14:00', user: 'John Doe', action: 'Updated', account: 'Accounts Payable', details: 'Balance: ₹34,56,789', ip: '192.168.1.100' },
    { date: '2024-03-19 16:30', user: 'Jane Smith', action: 'Created', account: 'New Revenue', details: 'Service Revenue', ip: '192.168.1.101' },
    { date: '2024-03-19 16:25', user: 'Admin', action: 'Updated', account: 'Owner\'s Equity', details: 'Balance: ₹1,00,00,000', ip: '192.168.1.102' },
    { date: '2024-03-19 16:20', user: 'John Doe', action: 'Activated', account: 'Fixed Assets', details: 'Status: Active', ip: '192.168.1.100' }
  ]

  // Compliance Checks Data
  const complianceChecks = [
    { check: 'Chart of Accounts Structure Valid', status: 'Passed', description: 'All accounts follow proper hierarchy rules' },
    { check: 'Account Codes Follow Standard Format', status: 'Passed', description: 'All account codes are properly formatted' },
    { check: 'Parent-Child Relationships Valid', status: 'Passed', description: 'No circular references or invalid relationships' },
    { check: 'Account Types Properly Classified', status: 'Passed', description: 'All accounts have correct type assignments' },
    { check: 'GST Configuration Complete', status: 'Passed', description: 'All applicable accounts have GST settings' },
    { check: 'Opening Balances Balanced', status: 'Passed', description: 'All opening balances are properly recorded' },
    { check: 'Trial Balance Matches', status: 'Passed', description: 'Trial balance is properly balanced' },
    { check: 'Balance Sheet Balances', status: 'Passed', description: 'Balance sheet totals are correct' },
    { check: 'P&L Statement Complete', status: 'Passed', description: 'Profit & Loss statement is complete' },
    { check: 'All Required Fields Populated', status: 'Passed', description: 'All mandatory fields are filled' }
  ]

  // Helper functions
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount)
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Passed':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Passed</Badge>
      case 'Warning':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Warning</Badge>
      case 'Failed':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Failed</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Passed':
        return <CheckCircle className="h-5 w-5 text-green-600" />
      case 'Warning':
        return <AlertTriangle className="h-5 w-5 text-yellow-600" />
      case 'Failed':
        return <XCircle className="h-5 w-5 text-red-600" />
      default:
        return <Circle className="h-5 w-5 text-gray-600" />
    }
  }

  const getAccountTypeColor = (type: string) => {
    switch (type) {
      case 'ASSETS': return 'text-blue-600'
      case 'LIABILITIES': return 'text-red-600'
      case 'EQUITY': return 'text-green-600'
      case 'REVENUE': return 'text-purple-600'
      case 'EXPENSES': return 'text-orange-600'
      default: return 'text-gray-600'
    }
  }

  const getActionIcon = (action: string) => {
    switch (action) {
      case 'Created':
        return <Plus className="h-4 w-4 text-green-600" />
      case 'Updated':
        return <Edit className="h-4 w-4 text-blue-600" />
      case 'Deleted':
        return <Trash2 className="h-4 w-4 text-red-600" />
      case 'Activated':
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case 'Deactivated':
        return <XCircle className="h-4 w-4 text-red-600" />
      default:
        return <Activity className="h-4 w-4 text-gray-600" />
    }
  }

  const getActionColor = (action: string) => {
    switch (action) {
      case 'Created':
        return 'text-green-600'
      case 'Updated':
        return 'text-blue-600'
      case 'Deleted':
        return 'text-red-600'
      case 'Activated':
        return 'text-green-600'
      case 'Deactivated':
        return 'text-red-600'
      default:
        return 'text-gray-600'
    }
  }

  
  const handleDownloadclassNameh4w4 = () => {
    console.log('<Download className="h-4 w-4" /> clicked');
    // TODO: Implement <Download className="h-4 w-4" /> functionality
  };
return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                <Shield className="h-8 w-8 text-purple-600" />
                Account Validation & Audit Trail
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                📊 Financial Management &gt; 🛡️ Validation &amp; Audit &gt; 📋 Compliance &amp; History
              </p>
            </div>
            <div className="flex gap-2 items-center">
              <Button variant="outline" onClick={() => setShowValidationReport(true)}>
                <FileText className="h-4 w-4 mr-2" />
                Validation Report
              </Button>
              <Button variant="outline" onClick={() => setShowExport(true)}>
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              <Button className="bg-purple-600 hover:bg-purple-700 text-white">
                <RefreshCw className="h-4 w-4 mr-2" />
                Run Validation
              </Button>
            </div>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="validation">Validation Rules</TabsTrigger>
            <TabsTrigger value="audit">Audit Trail</TabsTrigger>
            <TabsTrigger value="compliance">Compliance</TabsTrigger>
          </TabsList>

          {/* Validation Rules Tab */}
          <TabsContent value="validation" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5 text-purple-600" />
                  Account Validation Rules
                </CardTitle>
                <CardDescription>
                  Validate account structure, relationships, and compliance
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center mb-4">
            <div className="flex gap-2 items-center">
                      <Select value={validationFilters.ruleType} onValueChange={(value) => setValidationFilters({...validationFilters, ruleType: value})}>
                        <SelectTrigger className="w-40">
                          <SelectValue placeholder="Rule Type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Rules</SelectItem>
                          <SelectItem value="code">Code</SelectItem>
                          <SelectItem value="name">Name</SelectItem>
                          <SelectItem value="hierarchy">Hierarchy</SelectItem>
                          <SelectItem value="balance">Balance</SelectItem>
                          <SelectItem value="gst">GST</SelectItem>
                        </SelectContent>
                      </Select>
                      
                      <Select value={validationFilters.status} onValueChange={(value) => setValidationFilters({...validationFilters, status: value})}>
                        <SelectTrigger className="w-40">
                          <SelectValue placeholder="Status" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Status</SelectItem>
                          <SelectItem value="passed">Passed</SelectItem>
                          <SelectItem value="warning">Warning</SelectItem>
                          <SelectItem value="failed">Failed</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex gap-2 items-center">
              <Button variant="outline">
                        <RefreshCw className="h-4 w-4 mr-2" />
                        Validate All
                      </Button>
                      <Button variant="outline">
                        <FileText className="h-4 w-4 mr-2" />
                        Generate Report
                      </Button>
                      <Button variant="outline">
                        <RefreshCw className="h-4 w-4 mr-2" />
                        Reset
                      </Button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">
                        {validationResults.filter(r => r.status === 'Passed').length}
                      </div>
                      <div className="text-sm text-gray-600">Passed</div>
                    </div>
                    <div className="text-center p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-yellow-600">
                        {validationResults.filter(r => r.status === 'Warning').length}
                      </div>
                      <div className="text-sm text-gray-600">Warnings</div>
                    </div>
                    <div className="text-center p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-red-600">
                        {validationResults.filter(r => r.status === 'Failed').length}
                      </div>
                      <div className="text-sm text-gray-600">Failed</div>
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-3 px-4 font-semibold">Account Code</th>
                          <th className="text-left py-3 px-4 font-semibold">Account Name</th>
                          <th className="text-left py-3 px-4 font-semibold">Type</th>
                          <th className="text-left py-3 px-4 font-semibold">Status</th>
                          <th className="text-left py-3 px-4 font-semibold">Issues</th>
                          <th className="text-left py-3 px-4 font-semibold">Last Checked</th>
                          <th className="text-left py-3 px-4 font-semibold">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {validationResults.map((result, index) => (
                          <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                            <td className="py-3 px-4 font-mono text-sm">{result.code}</td>
                            <td className="py-3 px-4">{result.name}</td>
                            <td className="py-3 px-4">
                              <span className={`font-medium ${getAccountTypeColor(result.type)}`}>
                                {result.type}
                              </span>
                            </td>
                            <td className="py-3 px-4">
                              <div className="flex items-center gap-2">
                                {getStatusIcon(result.status)}
                                {getStatusBadge(result.status)}
                              </div>
                            </td>
                            <td className="py-3 px-4 text-sm text-gray-600">{result.issues}</td>
                            <td className="py-3 px-4 text-sm text-gray-500">{result.lastChecked}</td>
                            <td className="py-3 px-4">
                              <div className="flex gap-2 items-center">
              <Button variant="ghost" size="sm">
                                  <Eye className="h-4 w-4" />
                                </Button>
                                <Button variant="ghost" size="sm">
                                  <Edit className="h-4 w-4" />
                                </Button>
                                <Button variant="ghost" size="sm">
                                  <RefreshCw className="h-4 w-4" />
                                </Button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Audit Trail Tab */}
          <TabsContent value="audit" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <History className="h-5 w-5 text-blue-600" />
                  Account Audit Trail
                </CardTitle>
                <CardDescription>
                  Complete history of all account changes and activities
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center mb-4">
            <div className="flex gap-2 items-center">
                      <Input
                        type="date"
                        value={auditFilters.dateRange}
                        onChange={(e) => setAuditFilters({...auditFilters, dateRange: e.target.value})}
                        className="w-40"
                      />
                      <Input
                        type="date"
                        value={auditFilters.endDate}
                        onChange={(e) => setAuditFilters({...auditFilters, endDate: e.target.value})}
                        className="w-40"
                      />
                      <Select value={auditFilters.user} onValueChange={(value) => setAuditFilters({...auditFilters, user: value})}>
                        <SelectTrigger className="w-40">
                          <SelectValue placeholder="User" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Users</SelectItem>
                          <SelectItem value="john">John Doe</SelectItem>
                          <SelectItem value="jane">Jane Smith</SelectItem>
                          <SelectItem value="admin">Admin</SelectItem>
                        </SelectContent>
                      </Select>
                      <Select value={auditFilters.action} onValueChange={(value) => setAuditFilters({...auditFilters, action: value})}>
                        <SelectTrigger className="w-40">
                          <SelectValue placeholder="Action" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Actions</SelectItem>
                          <SelectItem value="created">Created</SelectItem>
                          <SelectItem value="updated">Updated</SelectItem>
                          <SelectItem value="deleted">Deleted</SelectItem>
                          <SelectItem value="activated">Activated</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex gap-2 items-center">
              <Button variant="outline">
                        <Search className="h-4 w-4 mr-2" />
                        Search
                      </Button>
                      <Button variant="outline">
                        <RefreshCw className="h-4 w-4 mr-2" />
                        Reset
                      </Button>
                      <Button variant="outline">
                        <Download className="h-4 w-4 mr-2" />
                        Export Audit
                      </Button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                    <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">
                        {auditTrail.length}
                      </div>
                      <div className="text-sm text-gray-600">Total Activities</div>
                    </div>
                    <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">
                        {auditTrail.filter(a => a.action === 'Created').length}
                      </div>
                      <div className="text-sm text-gray-600">Created</div>
                    </div>
                    <div className="text-center p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-yellow-600">
                        {auditTrail.filter(a => a.action === 'Updated').length}
                      </div>
                      <div className="text-sm text-gray-600">Updated</div>
                    </div>
                    <div className="text-center p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-red-600">
                        {auditTrail.filter(a => a.action === 'Deleted').length}
                      </div>
                      <div className="text-sm text-gray-600">Deleted</div>
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-3 px-4 font-semibold">Date/Time</th>
                          <th className="text-left py-3 px-4 font-semibold">User</th>
                          <th className="text-left py-3 px-4 font-semibold">Action</th>
                          <th className="text-left py-3 px-4 font-semibold">Account</th>
                          <th className="text-left py-3 px-4 font-semibold">Details</th>
                          <th className="text-left py-3 px-4 font-semibold">IP Address</th>
                          <th className="text-left py-3 px-4 font-semibold">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {auditTrail.map((item, index) => (
                          <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                            <td className="py-3 px-4 font-mono text-sm">{item.date}</td>
                            <td className="py-3 px-4">
                              <div className="flex items-center gap-2">
                                <User className="h-4 w-4 text-gray-500" />
                                {item.user}
                              </div>
                            </td>
                            <td className="py-3 px-4">
                              <div className="flex items-center gap-2">
                                {getActionIcon(item.action)}
                                <span className={`font-medium ${getActionColor(item.action)}`}>
                                  {item.action}
                                </span>
                              </div>
                            </td>
                            <td className="py-3 px-4 font-medium">{item.account}</td>
                            <td className="py-3 px-4 text-sm text-gray-600">{item.details}</td>
                            <td className="py-3 px-4 font-mono text-sm text-gray-500">{item.ip}</td>
                            <td className="py-3 px-4">
                              <div className="flex gap-2 items-center">
              <Button variant="ghost" size="sm">
                                  <Eye className="h-4 w-4" />
                                </Button>
                                <Buttonvariant="ghost" size="sm" onClick={handleDownloadclassNameh4w4}>
                                  <Download className="h-4 w-4" />
                                </Button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Compliance Tab */}
          <TabsContent value="compliance" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  Compliance Checks
                </CardTitle>
                <CardDescription>
                  Verify compliance with accounting standards and regulations
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">
                        {complianceChecks.filter(c => c.status === 'Passed').length}
                      </div>
                      <div className="text-sm text-gray-600">Passed Checks</div>
                    </div>
                    <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">
                        {complianceChecks.length}
                      </div>
                      <div className="text-sm text-gray-600">Total Checks</div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {complianceChecks.map((check, index) => (
                      <div key={index} className="flex items-start gap-3 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                        <div className="flex-1">
                          <div className="font-medium text-gray-900 dark:text-white">{check.check}</div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">{check.description}</div>
                        </div>
                        <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                          {check.status}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Validation Report Dialog */}
        <Dialog open={showValidationReport} onOpenChange={setShowValidationReport}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-purple-600" />
                Validation Report
              </DialogTitle>
              <DialogDescription>
                Detailed validation report with all checks and results
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">
                    {validationResults.filter(r => r.status === 'Passed').length}
                  </div>
                  <div className="text-sm text-gray-600">Passed</div>
                </div>
                <div className="text-center p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                  <div className="text-2xl font-bold text-yellow-600">
                    {validationResults.filter(r => r.status === 'Warning').length}
                  </div>
                  <div className="text-sm text-gray-600">Warnings</div>
                </div>
                <div className="text-center p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                  <div className="text-2xl font-bold text-red-600">
                    {validationResults.filter(r => r.status === 'Failed').length}
                  </div>
                  <div className="text-sm text-gray-600">Failed</div>
                </div>
              </div>
              
              <div className="space-y-3">
                <h4 className="font-semibold">Validation Summary</h4>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Total Accounts Validated:</span>
                    <span className="font-semibold">{validationResults.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Passed:</span>
                    <span className="font-semibold text-green-600">
                      {validationResults.filter(r => r.status === 'Passed').length}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Warnings:</span>
                    <span className="font-semibold text-yellow-600">
                      {validationResults.filter(r => r.status === 'Warning').length}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Failed:</span>
                    <span className="font-semibold text-red-600">
                      {validationResults.filter(r => r.status === 'Failed').length}
                    </span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowValidationReport(false)}>
                Close
              </Button>
              <Button>
                <Download className="h-4 w-4 mr-2" />
                Export Report
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Export Dialog */}
        <Dialog open={showExport} onOpenChange={setShowExport}>
          <DialogContent className="max-w-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Download className="h-5 w-5 text-purple-600" />
                Export Data
              </DialogTitle>
              <DialogDescription>
                Choose export format and options for validation and audit data
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div>
                <Label htmlFor="exportFormat">Export Format</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select format" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="excel">Excel (.xlsx)</SelectItem>
                    <SelectItem value="pdf">PDF (.pdf)</SelectItem>
                    <SelectItem value="csv">CSV (.csv)</SelectItem>
                    <SelectItem value="json">JSON (.json)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label>Export Options</Label>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeValidation" defaultChecked />
                    <Label htmlFor="includeValidation">Include Validation Results</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeAudit" defaultChecked />
                    <Label htmlFor="includeAudit">Include Audit Trail</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeCompliance" defaultChecked />
                    <Label htmlFor="includeCompliance">Include Compliance Checks</Label>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowExport(false)}>
                Cancel
              </Button>
              <Button>
                <Download className="h-4 w-4 mr-2" />
                Export Data
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}

                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Compliance Tab */}
          <TabsContent value="compliance" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  Compliance Checks
                </CardTitle>
                <CardDescription>
                  Verify compliance with accounting standards and regulations
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">
                        {complianceChecks.filter(c => c.status === 'Passed').length}
                      </div>
                      <div className="text-sm text-gray-600">Passed Checks</div>
                    </div>
                    <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">
                        {complianceChecks.length}
                      </div>
                      <div className="text-sm text-gray-600">Total Checks</div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {complianceChecks.map((check, index) => (
                      <div key={index} className="flex items-start gap-3 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                        <div className="flex-1">
                          <div className="font-medium text-gray-900 dark:text-white">{check.check}</div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">{check.description}</div>
                        </div>
                        <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                          {check.status}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Validation Report Dialog */}
        <Dialog open={showValidationReport} onOpenChange={setShowValidationReport}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-purple-600" />
                Validation Report
              </DialogTitle>
              <DialogDescription>
                Detailed validation report with all checks and results
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">
                    {validationResults.filter(r => r.status === 'Passed').length}
                  </div>
                  <div className="text-sm text-gray-600">Passed</div>
                </div>
                <div className="text-center p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                  <div className="text-2xl font-bold text-yellow-600">
                    {validationResults.filter(r => r.status === 'Warning').length}
                  </div>
                  <div className="text-sm text-gray-600">Warnings</div>
                </div>
                <div className="text-center p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                  <div className="text-2xl font-bold text-red-600">
                    {validationResults.filter(r => r.status === 'Failed').length}
                  </div>
                  <div className="text-sm text-gray-600">Failed</div>
                </div>
              </div>
              
              <div className="space-y-3">
                <h4 className="font-semibold">Validation Summary</h4>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Total Accounts Validated:</span>
                    <span className="font-semibold">{validationResults.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Passed:</span>
                    <span className="font-semibold text-green-600">
                      {validationResults.filter(r => r.status === 'Passed').length}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Warnings:</span>
                    <span className="font-semibold text-yellow-600">
                      {validationResults.filter(r => r.status === 'Warning').length}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Failed:</span>
                    <span className="font-semibold text-red-600">
                      {validationResults.filter(r => r.status === 'Failed').length}
                    </span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowValidationReport(false)}>
                Close
              </Button>
              'use client'

import { useState } from 'react'
import { 
  Shield, 
  Download, 
  FileText, 
  RefreshCw, 
  Calendar,
  Building,
  DollarSign,
  CheckCircle,
  AlertCircle,
  XCircle,
  TrendingUp,
  TrendingDown,
  Eye,
  Settings,
  Filter,
  Search,
  IndianRupee,
  Calculator,
  PieChart,
  Target,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  MoreHorizontal,
  Copy,
  Move,
  RotateCcw,
  CheckSquare,
  Square,
  PlusCircle,
  MinusCircle,
  BookOpen,
  FileSpreadsheet,
  Mail,
  Hash,
  Percent,
  Building2,
  Car,
  Laptop,
  Briefcase,
  Users,
  ShoppingCart,
  Wrench,
  Truck,
  CreditCard,
  PiggyBank,
  Landmark,
  Coins,
  Package,
  Receipt,
  BarChart3,
  LineChart,
  Activity,
  Zap,
  Award,
  Star,
  Plus,
  Edit,
  Trash2,
  Save,
  Database,
  Globe,
  Lock,
  Unlock,
  Key,
  Tag,
  FileCheck,
  FileX,
  AlertTriangle,
  Info,
  HelpCircle,
  FolderOpen,
  File,
  Archive,
  Clock,
  CheckCircle2,
  XCircle2,
  Loader2,
  User,
  UserCheck,
  UserX,
  History,
  Timeline,
  Calendar as CalendarIcon,
  Clock3,
  Timer,
  Stopwatch,
  Hourglass,
  Play,
  Pause,
  Square as SquareIcon,
  Circle,
  Triangle,
  Hexagon,
  Octagon,
  Pentagon,
  Diamond,
  Heart,
  Star as StarIcon,
  Moon,
  Sun,
  Cloud,
  CloudRain,
  CloudSnow,
  CloudLightning,
  CloudDrizzle,
  CloudFog,
  CloudHail,
  CloudSleet,
  CloudSun,
  CloudMoon,
  CloudSunRain,
  CloudMoonRain,
  CloudSnow,
  CloudLightning,
  CloudDrizzle,
  CloudFog,
  CloudHail,
  CloudSleet,
  CloudSun,
  CloudMoon,
  CloudSunRain,
  CloudMoonRain
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'

export default function AccountValidation() {
  const [activeTab, setActiveTab] = useState('validation')
  const [showValidationReport, setShowValidationReport] = useState(false)
  const [showAuditDetails, setShowAuditDetails] = useState(false)
  const [showExport, setShowExport] = useState(false)

  const [validationFilters, setValidationFilters] = useState({
    ruleType: 'all',
    status: 'all',
    dateRange: 'all'
  })

  const [auditFilters, setAuditFilters] = useState({
    dateRange: '2024-01-01',
    endDate: '2024-12-31',
    user: 'all',
    action: 'all',
    account: 'all'
  })

  // Validation Results Data
  const validationResults = [
    { code: '1001', name: 'Cash in Hand', type: 'ASSETS', status: 'Passed', issues: 'None', lastChecked: '2024-03-20 14:30' },
    { code: '1002', name: 'HDFC Bank', type: 'ASSETS', status: 'Passed', issues: 'None', lastChecked: '2024-03-20 14:30' },
    { code: '1003', name: 'SBI Bank', type: 'ASSETS', status: 'Warning', issues: 'Missing HSN code', lastChecked: '2024-03-20 14:30' },
    { code: '1010', name: 'Inventory', type: 'ASSETS', status: 'Passed', issues: 'None', lastChecked: '2024-03-20 14:30' },
    { code: '1020', name: 'Accounts Receivable', type: 'ASSETS', status: 'Failed', issues: 'Invalid parent account', lastChecked: '2024-03-20 14:30' },
    { code: '2001', name: 'Accounts Payable', type: 'LIABILITIES', status: 'Passed', issues: 'None', lastChecked: '2024-03-20 14:30' },
    { code: '3001', name: 'Owner\'s Equity', type: 'EQUITY', status: 'Passed', issues: 'None', lastChecked: '2024-03-20 14:30' },
    { code: '4001', name: 'Sales Revenue', type: 'REVENUE', status: 'Warning', issues: 'Missing GST rate', lastChecked: '2024-03-20 14:30' },
    { code: '5001', name: 'Operating Expenses', type: 'EXPENSES', status: 'Failed', issues: 'Duplicate account code', lastChecked: '2024-03-20 14:30' }
  ]

  // Audit Trail Data
  const auditTrail = [
    { date: '2024-03-20 14:30', user: 'John Doe', action: 'Updated', account: 'Cash in Hand', details: 'Balance: ₹12,34,567', ip: '192.168.1.100' },
    { date: '2024-03-20 14:25', user: 'Jane Smith', action: 'Created', account: 'New Bank Account', details: 'HDFC Bank Account', ip: '192.168.1.101' },
    { date: '2024-03-20 14:20', user: 'Admin', action: 'Activated', account: 'Inventory', details: 'Status: Active', ip: '192.168.1.102' },
    { date: '2024-03-20 14:15', user: 'John Doe', action: 'Updated', account: 'Sales Revenue', details: 'GST Rate: 18%', ip: '192.168.1.100' },
    { date: '2024-03-20 14:10', user: 'Jane Smith', action: 'Deleted', account: 'Old Account', details: 'Account Removed', ip: '192.168.1.101' },
    { date: '2024-03-20 14:05', user: 'Admin', action: 'Created', account: 'New Expense', details: 'Operating Expenses', ip: '192.168.1.102' },
    { date: '2024-03-20 14:00', user: 'John Doe', action: 'Updated', account: 'Accounts Payable', details: 'Balance: ₹34,56,789', ip: '192.168.1.100' },
    { date: '2024-03-19 16:30', user: 'Jane Smith', action: 'Created', account: 'New Revenue', details: 'Service Revenue', ip: '192.168.1.101' },
    { date: '2024-03-19 16:25', user: 'Admin', action: 'Updated', account: 'Owner\'s Equity', details: 'Balance: ₹1,00,00,000', ip: '192.168.1.102' },
    { date: '2024-03-19 16:20', user: 'John Doe', action: 'Activated', account: 'Fixed Assets', details: 'Status: Active', ip: '192.168.1.100' }
  ]

  // Compliance Checks Data
  const complianceChecks = [
    { check: 'Chart of Accounts Structure Valid', status: 'Passed', description: 'All accounts follow proper hierarchy rules' },
    { check: 'Account Codes Follow Standard Format', status: 'Passed', description: 'All account codes are properly formatted' },
    { check: 'Parent-Child Relationships Valid', status: 'Passed', description: 'No circular references or invalid relationships' },
    { check: 'Account Types Properly Classified', status: 'Passed', description: 'All accounts have correct type assignments' },
    { check: 'GST Configuration Complete', status: 'Passed', description: 'All applicable accounts have GST settings' },
    { check: 'Opening Balances Balanced', status: 'Passed', description: 'All opening balances are properly recorded' },
    { check: 'Trial Balance Matches', status: 'Passed', description: 'Trial balance is properly balanced' },
    { check: 'Balance Sheet Balances', status: 'Passed', description: 'Balance sheet totals are correct' },
    { check: 'P&L Statement Complete', status: 'Passed', description: 'Profit & Loss statement is complete' },
    { check: 'All Required Fields Populated', status: 'Passed', description: 'All mandatory fields are filled' }
  ]

  // Helper functions
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount)
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Passed':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Passed</Badge>
      case 'Warning':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Warning</Badge>
      case 'Failed':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Failed</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Passed':
        return <CheckCircle className="h-5 w-5 text-green-600" />
      case 'Warning':
        return <AlertTriangle className="h-5 w-5 text-yellow-600" />
      case 'Failed':
        return <XCircle className="h-5 w-5 text-red-600" />
      default:
        return <Circle className="h-5 w-5 text-gray-600" />
    }
  }

  const getAccountTypeColor = (type: string) => {
    switch (type) {
      case 'ASSETS': return 'text-blue-600'
      case 'LIABILITIES': return 'text-red-600'
      case 'EQUITY': return 'text-green-600'
      case 'REVENUE': return 'text-purple-600'
      case 'EXPENSES': return 'text-orange-600'
      default: return 'text-gray-600'
    }
  }

  const getActionIcon = (action: string) => {
    switch (action) {
      case 'Created':
        return <Plus className="h-4 w-4 text-green-600" />
      case 'Updated':
        return <Edit className="h-4 w-4 text-blue-600" />
      case 'Deleted':
        return <Trash2 className="h-4 w-4 text-red-600" />
      case 'Activated':
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case 'Deactivated':
        return <XCircle className="h-4 w-4 text-red-600" />
      default:
        return <Activity className="h-4 w-4 text-gray-600" />
    }
  }

  const getActionColor = (action: string) => {
    switch (action) {
      case 'Created':
        return 'text-green-600'
      case 'Updated':
        return 'text-blue-600'
      case 'Deleted':
        return 'text-red-600'
      case 'Activated':
        return 'text-green-600'
      case 'Deactivated':
        return 'text-red-600'
      default:
        return 'text-gray-600'
    }
  }

  
  const handleDownloadclassNameh4w4mr2ExportReport = () => {
    console.log('<Download className="h-4 w-4 mr-2" />
                Export Report clicked');
    // TODO: Implement <Download className="h-4 w-4 mr-2" />
                Export Report functionality
  };
return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                <Shield className="h-8 w-8 text-purple-600" />
                Account Validation & Audit Trail
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                📊 Financial Management &gt; 🛡️ Validation &amp; Audit &gt; 📋 Compliance &amp; History
              </p>
            </div>
            <div className="flex gap-2 items-center">
              <Button variant="outline" onClick={() => setShowValidationReport(true)}>
                <FileText className="h-4 w-4 mr-2" />
                Validation Report
              </Button>
              <Button variant="outline" onClick={() => setShowExport(true)}>
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              <Button className="bg-purple-600 hover:bg-purple-700 text-white">
                <RefreshCw className="h-4 w-4 mr-2" />
                Run Validation
              </Button>
            </div>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="validation">Validation Rules</TabsTrigger>
            <TabsTrigger value="audit">Audit Trail</TabsTrigger>
            <TabsTrigger value="compliance">Compliance</TabsTrigger>
          </TabsList>

          {/* Validation Rules Tab */}
          <TabsContent value="validation" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5 text-purple-600" />
                  Account Validation Rules
                </CardTitle>
                <CardDescription>
                  Validate account structure, relationships, and compliance
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center mb-4">
            <div className="flex gap-2 items-center">
                      <Select value={validationFilters.ruleType} onValueChange={(value) => setValidationFilters({...validationFilters, ruleType: value})}>
                        <SelectTrigger className="w-40">
                          <SelectValue placeholder="Rule Type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Rules</SelectItem>
                          <SelectItem value="code">Code</SelectItem>
                          <SelectItem value="name">Name</SelectItem>
                          <SelectItem value="hierarchy">Hierarchy</SelectItem>
                          <SelectItem value="balance">Balance</SelectItem>
                          <SelectItem value="gst">GST</SelectItem>
                        </SelectContent>
                      </Select>
                      
                      <Select value={validationFilters.status} onValueChange={(value) => setValidationFilters({...validationFilters, status: value})}>
                        <SelectTrigger className="w-40">
                          <SelectValue placeholder="Status" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Status</SelectItem>
                          <SelectItem value="passed">Passed</SelectItem>
                          <SelectItem value="warning">Warning</SelectItem>
                          <SelectItem value="failed">Failed</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex gap-2 items-center">
              <Button variant="outline">
                        <RefreshCw className="h-4 w-4 mr-2" />
                        Validate All
                      </Button>
                      <Button variant="outline">
                        <FileText className="h-4 w-4 mr-2" />
                        Generate Report
                      </Button>
                      <Button variant="outline">
                        <RefreshCw className="h-4 w-4 mr-2" />
                        Reset
                      </Button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">
                        {validationResults.filter(r => r.status === 'Passed').length}
                      </div>
                      <div className="text-sm text-gray-600">Passed</div>
                    </div>
                    <div className="text-center p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-yellow-600">
                        {validationResults.filter(r => r.status === 'Warning').length}
                      </div>
                      <div className="text-sm text-gray-600">Warnings</div>
                    </div>
                    <div className="text-center p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-red-600">
                        {validationResults.filter(r => r.status === 'Failed').length}
                      </div>
                      <div className="text-sm text-gray-600">Failed</div>
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-3 px-4 font-semibold">Account Code</th>
                          <th className="text-left py-3 px-4 font-semibold">Account Name</th>
                          <th className="text-left py-3 px-4 font-semibold">Type</th>
                          <th className="text-left py-3 px-4 font-semibold">Status</th>
                          <th className="text-left py-3 px-4 font-semibold">Issues</th>
                          <th className="text-left py-3 px-4 font-semibold">Last Checked</th>
                          <th className="text-left py-3 px-4 font-semibold">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {validationResults.map((result, index) => (
                          <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                            <td className="py-3 px-4 font-mono text-sm">{result.code}</td>
                            <td className="py-3 px-4">{result.name}</td>
                            <td className="py-3 px-4">
                              <span className={`font-medium ${getAccountTypeColor(result.type)}`}>
                                {result.type}
                              </span>
                            </td>
                            <td className="py-3 px-4">
                              <div className="flex items-center gap-2">
                                {getStatusIcon(result.status)}
                                {getStatusBadge(result.status)}
                              </div>
                            </td>
                            <td className="py-3 px-4 text-sm text-gray-600">{result.issues}</td>
                            <td className="py-3 px-4 text-sm text-gray-500">{result.lastChecked}</td>
                            <td className="py-3 px-4">
                              <div className="flex gap-2 items-center">
              <Button variant="ghost" size="sm">
                                  <Eye className="h-4 w-4" />
                                </Button>
                                <Button variant="ghost" size="sm">
                                  <Edit className="h-4 w-4" />
                                </Button>
                                <Button variant="ghost" size="sm">
                                  <RefreshCw className="h-4 w-4" />
                                </Button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Audit Trail Tab */}
          <TabsContent value="audit" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <History className="h-5 w-5 text-blue-600" />
                  Account Audit Trail
                </CardTitle>
                <CardDescription>
                  Complete history of all account changes and activities
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center mb-4">
            <div className="flex gap-2 items-center">
                      <Input
                        type="date"
                        value={auditFilters.dateRange}
                        onChange={(e) => setAuditFilters({...auditFilters, dateRange: e.target.value})}
                        className="w-40"
                      />
                      <Input
                        type="date"
                        value={auditFilters.endDate}
                        onChange={(e) => setAuditFilters({...auditFilters, endDate: e.target.value})}
                        className="w-40"
                      />
                      <Select value={auditFilters.user} onValueChange={(value) => setAuditFilters({...auditFilters, user: value})}>
                        <SelectTrigger className="w-40">
                          <SelectValue placeholder="User" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Users</SelectItem>
                          <SelectItem value="john">John Doe</SelectItem>
                          <SelectItem value="jane">Jane Smith</SelectItem>
                          <SelectItem value="admin">Admin</SelectItem>
                        </SelectContent>
                      </Select>
                      <Select value={auditFilters.action} onValueChange={(value) => setAuditFilters({...auditFilters, action: value})}>
                        <SelectTrigger className="w-40">
                          <SelectValue placeholder="Action" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Actions</SelectItem>
                          <SelectItem value="created">Created</SelectItem>
                          <SelectItem value="updated">Updated</SelectItem>
                          <SelectItem value="deleted">Deleted</SelectItem>
                          <SelectItem value="activated">Activated</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex gap-2 items-center">
              <Button variant="outline">
                        <Search className="h-4 w-4 mr-2" />
                        Search
                      </Button>
                      <Button variant="outline">
                        <RefreshCw className="h-4 w-4 mr-2" />
                        Reset
                      </Button>
                      <Button variant="outline">
                        <Download className="h-4 w-4 mr-2" />
                        Export Audit
                      </Button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                    <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">
                        {auditTrail.length}
                      </div>
                      <div className="text-sm text-gray-600">Total Activities</div>
                    </div>
                    <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">
                        {auditTrail.filter(a => a.action === 'Created').length}
                      </div>
                      <div className="text-sm text-gray-600">Created</div>
                    </div>
                    <div className="text-center p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-yellow-600">
                        {auditTrail.filter(a => a.action === 'Updated').length}
                      </div>
                      <div className="text-sm text-gray-600">Updated</div>
                    </div>
                    <div className="text-center p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-red-600">
                        {auditTrail.filter(a => a.action === 'Deleted').length}
                      </div>
                      <div className="text-sm text-gray-600">Deleted</div>
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-3 px-4 font-semibold">Date/Time</th>
                          <th className="text-left py-3 px-4 font-semibold">User</th>
                          <th className="text-left py-3 px-4 font-semibold">Action</th>
                          <th className="text-left py-3 px-4 font-semibold">Account</th>
                          <th className="text-left py-3 px-4 font-semibold">Details</th>
                          <th className="text-left py-3 px-4 font-semibold">IP Address</th>
                          <th className="text-left py-3 px-4 font-semibold">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {auditTrail.map((item, index) => (
                          <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                            <td className="py-3 px-4 font-mono text-sm">{item.date}</td>
                            <td className="py-3 px-4">
                              <div className="flex items-center gap-2">
                                <User className="h-4 w-4 text-gray-500" />
                                {item.user}
                              </div>
                            </td>
                            <td className="py-3 px-4">
                              <div className="flex items-center gap-2">
                                {getActionIcon(item.action)}
                                <span className={`font-medium ${getActionColor(item.action)}`}>
                                  {item.action}
                                </span>
                              </div>
                            </td>
                            <td className="py-3 px-4 font-medium">{item.account}</td>
                            <td className="py-3 px-4 text-sm text-gray-600">{item.details}</td>
                            <td className="py-3 px-4 font-mono text-sm text-gray-500">{item.ip}</td>
                            <td className="py-3 px-4">
                              <div className="flex gap-2 items-center">
              <Button variant="ghost" size="sm">
                                  <Eye className="h-4 w-4" />
                                </Button>
                                <Button variant="ghost" size="sm">
                                  <Download className="h-4 w-4" />
                                </Button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Compliance Tab */}
          <TabsContent value="compliance" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  Compliance Checks
                </CardTitle>
                <CardDescription>
                  Verify compliance with accounting standards and regulations
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">
                        {complianceChecks.filter(c => c.status === 'Passed').length}
                      </div>
                      <div className="text-sm text-gray-600">Passed Checks</div>
                    </div>
                    <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">
                        {complianceChecks.length}
                      </div>
                      <div className="text-sm text-gray-600">Total Checks</div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {complianceChecks.map((check, index) => (
                      <div key={index} className="flex items-start gap-3 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                        <div className="flex-1">
                          <div className="font-medium text-gray-900 dark:text-white">{check.check}</div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">{check.description}</div>
                        </div>
                        <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                          {check.status}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Validation Report Dialog */}
        <Dialog open={showValidationReport} onOpenChange={setShowValidationReport}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-purple-600" />
                Validation Report
              </DialogTitle>
              <DialogDescription>
                Detailed validation report with all checks and results
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">
                    {validationResults.filter(r => r.status === 'Passed').length}
                  </div>
                  <div className="text-sm text-gray-600">Passed</div>
                </div>
                <div className="text-center p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                  <div className="text-2xl font-bold text-yellow-600">
                    {validationResults.filter(r => r.status === 'Warning').length}
                  </div>
                  <div className="text-sm text-gray-600">Warnings</div>
                </div>
                <div className="text-center p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                  <div className="text-2xl font-bold text-red-600">
                    {validationResults.filter(r => r.status === 'Failed').length}
                  </div>
                  <div className="text-sm text-gray-600">Failed</div>
                </div>
              </div>
              
              <div className="space-y-3">
                <h4 className="font-semibold">Validation Summary</h4>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Total Accounts Validated:</span>
                    <span className="font-semibold">{validationResults.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Passed:</span>
                    <span className="font-semibold text-green-600">
                      {validationResults.filter(r => r.status === 'Passed').length}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Warnings:</span>
                    <span className="font-semibold text-yellow-600">
                      {validationResults.filter(r => r.status === 'Warning').length}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Failed:</span>
                    <span className="font-semibold text-red-600">
                      {validationResults.filter(r => r.status === 'Failed').length}
                    </span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowValidationReport(false)}>
                Close
              </Button>
              <Button onClick={handleDownloadclassNameh4w4mr2ExportReport}>
                <Download className="h-4 w-4 mr-2" />
                Export Report
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Export Dialog */}
        <Dialog open={showExport} onOpenChange={setShowExport}>
          <DialogContent className="max-w-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Download className="h-5 w-5 text-purple-600" />
                Export Data
              </DialogTitle>
              <DialogDescription>
                Choose export format and options for validation and audit data
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div>
                <Label htmlFor="exportFormat">Export Format</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select format" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="excel">Excel (.xlsx)</SelectItem>
                    <SelectItem value="pdf">PDF (.pdf)</SelectItem>
                    <SelectItem value="csv">CSV (.csv)</SelectItem>
                    <SelectItem value="json">JSON (.json)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label>Export Options</Label>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeValidation" defaultChecked />
                    <Label htmlFor="includeValidation">Include Validation Results</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeAudit" defaultChecked />
                    <Label htmlFor="includeAudit">Include Audit Trail</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeCompliance" defaultChecked />
                    <Label htmlFor="includeCompliance">Include Compliance Checks</Label>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowExport(false)}>
                Cancel
              </Button>
              <Button>
                <Download className="h-4 w-4 mr-2" />
                Export Data
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}

            </div>
          </DialogContent>
        </Dialog>

        {/* Export Dialog */}
        <Dialog open={showExport} onOpenChange={setShowExport}>
          <DialogContent className="max-w-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Download className="h-5 w-5 text-purple-600" />
                Export Data
              </DialogTitle>
              <DialogDescription>
                Choose export format and options for validation and audit data
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div>
                <Label htmlFor="exportFormat">Export Format</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select format" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="excel">Excel (.xlsx)</SelectItem>
                    <SelectItem value="pdf">PDF (.pdf)</SelectItem>
                    <SelectItem value="csv">CSV (.csv)</SelectItem>
                    <SelectItem value="json">JSON (.json)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label>Export Options</Label>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeValidation" defaultChecked />
                    <Label htmlFor="includeValidation">Include Validation Results</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeAudit" defaultChecked />
                    <Label htmlFor="includeAudit">Include Audit Trail</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeCompliance" defaultChecked />
                    <Label htmlFor="includeCompliance">Include Compliance Checks</Label>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowExport(false)}>
                Cancel
              </Button>
              'use client'

import { useState } from 'react'
import { 
  Shield, 
  Download, 
  FileText, 
  RefreshCw, 
  Calendar,
  Building,
  DollarSign,
  CheckCircle,
  AlertCircle,
  XCircle,
  TrendingUp,
  TrendingDown,
  Eye,
  Settings,
  Filter,
  Search,
  IndianRupee,
  Calculator,
  PieChart,
  Target,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  MoreHorizontal,
  Copy,
  Move,
  RotateCcw,
  CheckSquare,
  Square,
  PlusCircle,
  MinusCircle,
  BookOpen,
  FileSpreadsheet,
  Mail,
  Hash,
  Percent,
  Building2,
  Car,
  Laptop,
  Briefcase,
  Users,
  ShoppingCart,
  Wrench,
  Truck,
  CreditCard,
  PiggyBank,
  Landmark,
  Coins,
  Package,
  Receipt,
  BarChart3,
  LineChart,
  Activity,
  Zap,
  Award,
  Star,
  Plus,
  Edit,
  Trash2,
  Save,
  Database,
  Globe,
  Lock,
  Unlock,
  Key,
  Tag,
  FileCheck,
  FileX,
  AlertTriangle,
  Info,
  HelpCircle,
  FolderOpen,
  File,
  Archive,
  Clock,
  CheckCircle2,
  XCircle2,
  Loader2,
  User,
  UserCheck,
  UserX,
  History,
  Timeline,
  Calendar as CalendarIcon,
  Clock3,
  Timer,
  Stopwatch,
  Hourglass,
  Play,
  Pause,
  Square as SquareIcon,
  Circle,
  Triangle,
  Hexagon,
  Octagon,
  Pentagon,
  Diamond,
  Heart,
  Star as StarIcon,
  Moon,
  Sun,
  Cloud,
  CloudRain,
  CloudSnow,
  CloudLightning,
  CloudDrizzle,
  CloudFog,
  CloudHail,
  CloudSleet,
  CloudSun,
  CloudMoon,
  CloudSunRain,
  CloudMoonRain,
  CloudSnow,
  CloudLightning,
  CloudDrizzle,
  CloudFog,
  CloudHail,
  CloudSleet,
  CloudSun,
  CloudMoon,
  CloudSunRain,
  CloudMoonRain
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'

export default function AccountValidation() {
  const [activeTab, setActiveTab] = useState('validation')
  const [showValidationReport, setShowValidationReport] = useState(false)
  const [showAuditDetails, setShowAuditDetails] = useState(false)
  const [showExport, setShowExport] = useState(false)

  const [validationFilters, setValidationFilters] = useState({
    ruleType: 'all',
    status: 'all',
    dateRange: 'all'
  })

  const [auditFilters, setAuditFilters] = useState({
    dateRange: '2024-01-01',
    endDate: '2024-12-31',
    user: 'all',
    action: 'all',
    account: 'all'
  })

  // Validation Results Data
  const validationResults = [
    { code: '1001', name: 'Cash in Hand', type: 'ASSETS', status: 'Passed', issues: 'None', lastChecked: '2024-03-20 14:30' },
    { code: '1002', name: 'HDFC Bank', type: 'ASSETS', status: 'Passed', issues: 'None', lastChecked: '2024-03-20 14:30' },
    { code: '1003', name: 'SBI Bank', type: 'ASSETS', status: 'Warning', issues: 'Missing HSN code', lastChecked: '2024-03-20 14:30' },
    { code: '1010', name: 'Inventory', type: 'ASSETS', status: 'Passed', issues: 'None', lastChecked: '2024-03-20 14:30' },
    { code: '1020', name: 'Accounts Receivable', type: 'ASSETS', status: 'Failed', issues: 'Invalid parent account', lastChecked: '2024-03-20 14:30' },
    { code: '2001', name: 'Accounts Payable', type: 'LIABILITIES', status: 'Passed', issues: 'None', lastChecked: '2024-03-20 14:30' },
    { code: '3001', name: 'Owner\'s Equity', type: 'EQUITY', status: 'Passed', issues: 'None', lastChecked: '2024-03-20 14:30' },
    { code: '4001', name: 'Sales Revenue', type: 'REVENUE', status: 'Warning', issues: 'Missing GST rate', lastChecked: '2024-03-20 14:30' },
    { code: '5001', name: 'Operating Expenses', type: 'EXPENSES', status: 'Failed', issues: 'Duplicate account code', lastChecked: '2024-03-20 14:30' }
  ]

  // Audit Trail Data
  const auditTrail = [
    { date: '2024-03-20 14:30', user: 'John Doe', action: 'Updated', account: 'Cash in Hand', details: 'Balance: ₹12,34,567', ip: '192.168.1.100' },
    { date: '2024-03-20 14:25', user: 'Jane Smith', action: 'Created', account: 'New Bank Account', details: 'HDFC Bank Account', ip: '192.168.1.101' },
    { date: '2024-03-20 14:20', user: 'Admin', action: 'Activated', account: 'Inventory', details: 'Status: Active', ip: '192.168.1.102' },
    { date: '2024-03-20 14:15', user: 'John Doe', action: 'Updated', account: 'Sales Revenue', details: 'GST Rate: 18%', ip: '192.168.1.100' },
    { date: '2024-03-20 14:10', user: 'Jane Smith', action: 'Deleted', account: 'Old Account', details: 'Account Removed', ip: '192.168.1.101' },
    { date: '2024-03-20 14:05', user: 'Admin', action: 'Created', account: 'New Expense', details: 'Operating Expenses', ip: '192.168.1.102' },
    { date: '2024-03-20 14:00', user: 'John Doe', action: 'Updated', account: 'Accounts Payable', details: 'Balance: ₹34,56,789', ip: '192.168.1.100' },
    { date: '2024-03-19 16:30', user: 'Jane Smith', action: 'Created', account: 'New Revenue', details: 'Service Revenue', ip: '192.168.1.101' },
    { date: '2024-03-19 16:25', user: 'Admin', action: 'Updated', account: 'Owner\'s Equity', details: 'Balance: ₹1,00,00,000', ip: '192.168.1.102' },
    { date: '2024-03-19 16:20', user: 'John Doe', action: 'Activated', account: 'Fixed Assets', details: 'Status: Active', ip: '192.168.1.100' }
  ]

  // Compliance Checks Data
  const complianceChecks = [
    { check: 'Chart of Accounts Structure Valid', status: 'Passed', description: 'All accounts follow proper hierarchy rules' },
    { check: 'Account Codes Follow Standard Format', status: 'Passed', description: 'All account codes are properly formatted' },
    { check: 'Parent-Child Relationships Valid', status: 'Passed', description: 'No circular references or invalid relationships' },
    { check: 'Account Types Properly Classified', status: 'Passed', description: 'All accounts have correct type assignments' },
    { check: 'GST Configuration Complete', status: 'Passed', description: 'All applicable accounts have GST settings' },
    { check: 'Opening Balances Balanced', status: 'Passed', description: 'All opening balances are properly recorded' },
    { check: 'Trial Balance Matches', status: 'Passed', description: 'Trial balance is properly balanced' },
    { check: 'Balance Sheet Balances', status: 'Passed', description: 'Balance sheet totals are correct' },
    { check: 'P&L Statement Complete', status: 'Passed', description: 'Profit & Loss statement is complete' },
    { check: 'All Required Fields Populated', status: 'Passed', description: 'All mandatory fields are filled' }
  ]

  // Helper functions
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount)
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Passed':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Passed</Badge>
      case 'Warning':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Warning</Badge>
      case 'Failed':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Failed</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Passed':
        return <CheckCircle className="h-5 w-5 text-green-600" />
      case 'Warning':
        return <AlertTriangle className="h-5 w-5 text-yellow-600" />
      case 'Failed':
        return <XCircle className="h-5 w-5 text-red-600" />
      default:
        return <Circle className="h-5 w-5 text-gray-600" />
    }
  }

  const getAccountTypeColor = (type: string) => {
    switch (type) {
      case 'ASSETS': return 'text-blue-600'
      case 'LIABILITIES': return 'text-red-600'
      case 'EQUITY': return 'text-green-600'
      case 'REVENUE': return 'text-purple-600'
      case 'EXPENSES': return 'text-orange-600'
      default: return 'text-gray-600'
    }
  }

  const getActionIcon = (action: string) => {
    switch (action) {
      case 'Created':
        return <Plus className="h-4 w-4 text-green-600" />
      case 'Updated':
        return <Edit className="h-4 w-4 text-blue-600" />
      case 'Deleted':
        return <Trash2 className="h-4 w-4 text-red-600" />
      case 'Activated':
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case 'Deactivated':
        return <XCircle className="h-4 w-4 text-red-600" />
      default:
        return <Activity className="h-4 w-4 text-gray-600" />
    }
  }

  const getActionColor = (action: string) => {
    switch (action) {
      case 'Created':
        return 'text-green-600'
      case 'Updated':
        return 'text-blue-600'
      case 'Deleted':
        return 'text-red-600'
      case 'Activated':
        return 'text-green-600'
      case 'Deactivated':
        return 'text-red-600'
      default:
        return 'text-gray-600'
    }
  }

  
  const handleDownloadclassNameh4w4mr2ExportData = () => {
    console.log('<Download className="h-4 w-4 mr-2" />
                Export Data clicked');
    // TODO: Implement <Download className="h-4 w-4 mr-2" />
                Export Data functionality
  };
return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                <Shield className="h-8 w-8 text-purple-600" />
                Account Validation & Audit Trail
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                📊 Financial Management &gt; 🛡️ Validation &amp; Audit &gt; 📋 Compliance &amp; History
              </p>
            </div>
            <div className="flex gap-2 items-center">
              <Button variant="outline" onClick={() => setShowValidationReport(true)}>
                <FileText className="h-4 w-4 mr-2" />
                Validation Report
              </Button>
              <Button variant="outline" onClick={() => setShowExport(true)}>
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              <Button className="bg-purple-600 hover:bg-purple-700 text-white">
                <RefreshCw className="h-4 w-4 mr-2" />
                Run Validation
              </Button>
            </div>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="validation">Validation Rules</TabsTrigger>
            <TabsTrigger value="audit">Audit Trail</TabsTrigger>
            <TabsTrigger value="compliance">Compliance</TabsTrigger>
          </TabsList>

          {/* Validation Rules Tab */}
          <TabsContent value="validation" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5 text-purple-600" />
                  Account Validation Rules
                </CardTitle>
                <CardDescription>
                  Validate account structure, relationships, and compliance
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center mb-4">
            <div className="flex gap-2 items-center">
                      <Select value={validationFilters.ruleType} onValueChange={(value) => setValidationFilters({...validationFilters, ruleType: value})}>
                        <SelectTrigger className="w-40">
                          <SelectValue placeholder="Rule Type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Rules</SelectItem>
                          <SelectItem value="code">Code</SelectItem>
                          <SelectItem value="name">Name</SelectItem>
                          <SelectItem value="hierarchy">Hierarchy</SelectItem>
                          <SelectItem value="balance">Balance</SelectItem>
                          <SelectItem value="gst">GST</SelectItem>
                        </SelectContent>
                      </Select>
                      
                      <Select value={validationFilters.status} onValueChange={(value) => setValidationFilters({...validationFilters, status: value})}>
                        <SelectTrigger className="w-40">
                          <SelectValue placeholder="Status" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Status</SelectItem>
                          <SelectItem value="passed">Passed</SelectItem>
                          <SelectItem value="warning">Warning</SelectItem>
                          <SelectItem value="failed">Failed</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex gap-2 items-center">
              <Button variant="outline">
                        <RefreshCw className="h-4 w-4 mr-2" />
                        Validate All
                      </Button>
                      <Button variant="outline">
                        <FileText className="h-4 w-4 mr-2" />
                        Generate Report
                      </Button>
                      <Button variant="outline">
                        <RefreshCw className="h-4 w-4 mr-2" />
                        Reset
                      </Button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">
                        {validationResults.filter(r => r.status === 'Passed').length}
                      </div>
                      <div className="text-sm text-gray-600">Passed</div>
                    </div>
                    <div className="text-center p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-yellow-600">
                        {validationResults.filter(r => r.status === 'Warning').length}
                      </div>
                      <div className="text-sm text-gray-600">Warnings</div>
                    </div>
                    <div className="text-center p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-red-600">
                        {validationResults.filter(r => r.status === 'Failed').length}
                      </div>
                      <div className="text-sm text-gray-600">Failed</div>
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-3 px-4 font-semibold">Account Code</th>
                          <th className="text-left py-3 px-4 font-semibold">Account Name</th>
                          <th className="text-left py-3 px-4 font-semibold">Type</th>
                          <th className="text-left py-3 px-4 font-semibold">Status</th>
                          <th className="text-left py-3 px-4 font-semibold">Issues</th>
                          <th className="text-left py-3 px-4 font-semibold">Last Checked</th>
                          <th className="text-left py-3 px-4 font-semibold">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {validationResults.map((result, index) => (
                          <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                            <td className="py-3 px-4 font-mono text-sm">{result.code}</td>
                            <td className="py-3 px-4">{result.name}</td>
                            <td className="py-3 px-4">
                              <span className={`font-medium ${getAccountTypeColor(result.type)}`}>
                                {result.type}
                              </span>
                            </td>
                            <td className="py-3 px-4">
                              <div className="flex items-center gap-2">
                                {getStatusIcon(result.status)}
                                {getStatusBadge(result.status)}
                              </div>
                            </td>
                            <td className="py-3 px-4 text-sm text-gray-600">{result.issues}</td>
                            <td className="py-3 px-4 text-sm text-gray-500">{result.lastChecked}</td>
                            <td className="py-3 px-4">
                              <div className="flex gap-2 items-center">
              <Button variant="ghost" size="sm">
                                  <Eye className="h-4 w-4" />
                                </Button>
                                <Button variant="ghost" size="sm">
                                  <Edit className="h-4 w-4" />
                                </Button>
                                <Button variant="ghost" size="sm">
                                  <RefreshCw className="h-4 w-4" />
                                </Button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Audit Trail Tab */}
          <TabsContent value="audit" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <History className="h-5 w-5 text-blue-600" />
                  Account Audit Trail
                </CardTitle>
                <CardDescription>
                  Complete history of all account changes and activities
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center mb-4">
            <div className="flex gap-2 items-center">
                      <Input
                        type="date"
                        value={auditFilters.dateRange}
                        onChange={(e) => setAuditFilters({...auditFilters, dateRange: e.target.value})}
                        className="w-40"
                      />
                      <Input
                        type="date"
                        value={auditFilters.endDate}
                        onChange={(e) => setAuditFilters({...auditFilters, endDate: e.target.value})}
                        className="w-40"
                      />
                      <Select value={auditFilters.user} onValueChange={(value) => setAuditFilters({...auditFilters, user: value})}>
                        <SelectTrigger className="w-40">
                          <SelectValue placeholder="User" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Users</SelectItem>
                          <SelectItem value="john">John Doe</SelectItem>
                          <SelectItem value="jane">Jane Smith</SelectItem>
                          <SelectItem value="admin">Admin</SelectItem>
                        </SelectContent>
                      </Select>
                      <Select value={auditFilters.action} onValueChange={(value) => setAuditFilters({...auditFilters, action: value})}>
                        <SelectTrigger className="w-40">
                          <SelectValue placeholder="Action" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Actions</SelectItem>
                          <SelectItem value="created">Created</SelectItem>
                          <SelectItem value="updated">Updated</SelectItem>
                          <SelectItem value="deleted">Deleted</SelectItem>
                          <SelectItem value="activated">Activated</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex gap-2 items-center">
              <Button variant="outline">
                        <Search className="h-4 w-4 mr-2" />
                        Search
                      </Button>
                      <Button variant="outline">
                        <RefreshCw className="h-4 w-4 mr-2" />
                        Reset
                      </Button>
                      <Button variant="outline">
                        <Download className="h-4 w-4 mr-2" />
                        Export Audit
                      </Button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                    <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">
                        {auditTrail.length}
                      </div>
                      <div className="text-sm text-gray-600">Total Activities</div>
                    </div>
                    <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">
                        {auditTrail.filter(a => a.action === 'Created').length}
                      </div>
                      <div className="text-sm text-gray-600">Created</div>
                    </div>
                    <div className="text-center p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-yellow-600">
                        {auditTrail.filter(a => a.action === 'Updated').length}
                      </div>
                      <div className="text-sm text-gray-600">Updated</div>
                    </div>
                    <div className="text-center p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-red-600">
                        {auditTrail.filter(a => a.action === 'Deleted').length}
                      </div>
                      <div className="text-sm text-gray-600">Deleted</div>
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-3 px-4 font-semibold">Date/Time</th>
                          <th className="text-left py-3 px-4 font-semibold">User</th>
                          <th className="text-left py-3 px-4 font-semibold">Action</th>
                          <th className="text-left py-3 px-4 font-semibold">Account</th>
                          <th className="text-left py-3 px-4 font-semibold">Details</th>
                          <th className="text-left py-3 px-4 font-semibold">IP Address</th>
                          <th className="text-left py-3 px-4 font-semibold">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {auditTrail.map((item, index) => (
                          <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                            <td className="py-3 px-4 font-mono text-sm">{item.date}</td>
                            <td className="py-3 px-4">
                              <div className="flex items-center gap-2">
                                <User className="h-4 w-4 text-gray-500" />
                                {item.user}
                              </div>
                            </td>
                            <td className="py-3 px-4">
                              <div className="flex items-center gap-2">
                                {getActionIcon(item.action)}
                                <span className={`font-medium ${getActionColor(item.action)}`}>
                                  {item.action}
                                </span>
                              </div>
                            </td>
                            <td className="py-3 px-4 font-medium">{item.account}</td>
                            <td className="py-3 px-4 text-sm text-gray-600">{item.details}</td>
                            <td className="py-3 px-4 font-mono text-sm text-gray-500">{item.ip}</td>
                            <td className="py-3 px-4">
                              <div className="flex gap-2 items-center">
              <Button variant="ghost" size="sm">
                                  <Eye className="h-4 w-4" />
                                </Button>
                                <Button variant="ghost" size="sm">
                                  <Download className="h-4 w-4" />
                                </Button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Compliance Tab */}
          <TabsContent value="compliance" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  Compliance Checks
                </CardTitle>
                <CardDescription>
                  Verify compliance with accounting standards and regulations
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">
                        {complianceChecks.filter(c => c.status === 'Passed').length}
                      </div>
                      <div className="text-sm text-gray-600">Passed Checks</div>
                    </div>
                    <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">
                        {complianceChecks.length}
                      </div>
                      <div className="text-sm text-gray-600">Total Checks</div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {complianceChecks.map((check, index) => (
                      <div key={index} className="flex items-start gap-3 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                        <div className="flex-1">
                          <div className="font-medium text-gray-900 dark:text-white">{check.check}</div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">{check.description}</div>
                        </div>
                        <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                          {check.status}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Validation Report Dialog */}
        <Dialog open={showValidationReport} onOpenChange={setShowValidationReport}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-purple-600" />
                Validation Report
              </DialogTitle>
              <DialogDescription>
                Detailed validation report with all checks and results
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">
                    {validationResults.filter(r => r.status === 'Passed').length}
                  </div>
                  <div className="text-sm text-gray-600">Passed</div>
                </div>
                <div className="text-center p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                  <div className="text-2xl font-bold text-yellow-600">
                    {validationResults.filter(r => r.status === 'Warning').length}
                  </div>
                  <div className="text-sm text-gray-600">Warnings</div>
                </div>
                <div className="text-center p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                  <div className="text-2xl font-bold text-red-600">
                    {validationResults.filter(r => r.status === 'Failed').length}
                  </div>
                  <div className="text-sm text-gray-600">Failed</div>
                </div>
              </div>
              
              <div className="space-y-3">
                <h4 className="font-semibold">Validation Summary</h4>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Total Accounts Validated:</span>
                    <span className="font-semibold">{validationResults.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Passed:</span>
                    <span className="font-semibold text-green-600">
                      {validationResults.filter(r => r.status === 'Passed').length}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Warnings:</span>
                    <span className="font-semibold text-yellow-600">
                      {validationResults.filter(r => r.status === 'Warning').length}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Failed:</span>
                    <span className="font-semibold text-red-600">
                      {validationResults.filter(r => r.status === 'Failed').length}
                    </span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowValidationReport(false)}>
                Close
              </Button>
              <Button>
                <Download className="h-4 w-4 mr-2" />
                Export Report
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Export Dialog */}
        <Dialog open={showExport} onOpenChange={setShowExport}>
          <DialogContent className="max-w-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Download className="h-5 w-5 text-purple-600" />
                Export Data
              </DialogTitle>
              <DialogDescription>
                Choose export format and options for validation and audit data
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div>
                <Label htmlFor="exportFormat">Export Format</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select format" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="excel">Excel (.xlsx)</SelectItem>
                    <SelectItem value="pdf">PDF (.pdf)</SelectItem>
                    <SelectItem value="csv">CSV (.csv)</SelectItem>
                    <SelectItem value="json">JSON (.json)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label>Export Options</Label>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeValidation" defaultChecked />
                    <Label htmlFor="includeValidation">Include Validation Results</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeAudit" defaultChecked />
                    <Label htmlFor="includeAudit">Include Audit Trail</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeCompliance" defaultChecked />
                    <Label htmlFor="includeCompliance">Include Compliance Checks</Label>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowExport(false)}>
                Cancel
              </Button>
              <Button onClick={handleDownloadclassNameh4w4mr2ExportData}>
                <Download className="h-4 w-4 mr-2" />
                Export Data
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}

            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}

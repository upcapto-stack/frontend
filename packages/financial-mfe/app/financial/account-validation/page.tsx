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
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Account Validation & Audit Trail</CardTitle>
            <CardDescription>Validation and audit information</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 dark:text-gray-400">Account validation content goes here</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
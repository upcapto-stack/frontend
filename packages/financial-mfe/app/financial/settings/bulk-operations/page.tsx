'use client'

import { useState } from 'react'
import { 
  Upload, 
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
  Shield,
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
  Loader2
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

export default function BulkOperations() {
  const [activeTab, setActiveTab] = useState('import')
  const [showImportDialog, setShowImportDialog] = useState(false)
  const [showExportDialog, setShowExportDialog] = useState(false)
  const [showBulkManagement, setShowBulkManagement] = useState(false)
  const [showTemplates, setShowTemplates] = useState(false)

  const [importData, setImportData] = useState({
    importType: 'Excel',
    file: null,
    createNew: true,
    updateExisting: true,
    skipDuplicates: false,
    validateData: true
  })

  const [exportData, setExportData] = useState({
    exportFormat: 'Excel',
    includeHierarchy: true,
    includeBalances: true,
    includeGST: true,
    includeDescriptions: true,
    includeTransactions: false,
    accountType: 'All',
    accountStatus: 'All',
    dateRange: 'All'
  })

  const [bulkActions, setBulkActions] = useState({
    selectedAccounts: [],
    action: '',
    newValue: '',
    updateAll: true,
    updateOnlyCurrent: false,
    updateOnlyEmpty: false,
    validateChanges: true,
    showPreview: true,
    createBackup: true
  })

  const [selectedAccounts, setSelectedAccounts] = useState([
    { code: '1001', name: 'Cash in Hand', type: 'ASSET', status: 'Active', selected: true },
    { code: '1002', name: 'HDFC Bank', type: 'ASSET', status: 'Active', selected: true },
    { code: '1003', name: 'SBI Bank', type: 'ASSET', status: 'Active', selected: true },
    { code: '1010', name: 'Inventory', type: 'ASSET', status: 'Active', selected: true },
    { code: '1020', name: 'Accounts Receivable', type: 'ASSET', status: 'Active', selected: true },
    { code: '2001', name: 'Accounts Payable', type: 'LIABILITY', status: 'Active', selected: true },
    { code: '3001', name: 'Owner\'s Equity', type: 'EQUITY', status: 'Active', selected: true },
    { code: '4001', name: 'Sales Revenue', type: 'REVENUE', status: 'Active', selected: true },
    { code: '5001', name: 'Operating Expenses', type: 'EXPENSE', status: 'Active', selected: true }
  ])

  const [importHistory, setImportHistory] = useState([
    { date: '2024-03-20 14:30', operation: 'Import', fileName: 'accounts_import.xlsx', records: 156, status: 'Success' },
    { date: '2024-03-20 14:25', operation: 'Export', fileName: 'accounts_export.xlsx', records: 1247, status: 'Success' },
    { date: '2024-03-19 16:30', operation: 'Import', fileName: 'new_accounts.csv', records: 89, status: 'Success' },
    { date: '2024-03-19 16:25', operation: 'Export', fileName: 'chart_of_accounts.pdf', records: 1247, status: 'Success' },
    { date: '2024-03-18 14:20', operation: 'Import', fileName: 'bulk_accounts.xlsx', records: 234, status: 'Partial' },
    { date: '2024-03-18 14:15', operation: 'Export', fileName: 'accounts_backup.csv', records: 1247, status: 'Success' }
  ])

  const [templates, setTemplates] = useState([
    { name: 'Manufacturing Standard', industry: 'Manufacturing', size: 'Medium', accounts: 156, description: 'Standard manufacturing chart of accounts' },
    { name: 'IT Services Complete', industry: 'IT Services', size: 'Small', accounts: 89, description: 'Complete IT services chart of accounts' },
    { name: 'Retail Chain Template', industry: 'Retail', size: 'Large', accounts: 234, description: 'Retail chain chart of accounts' },
    { name: 'Healthcare Practice', industry: 'Healthcare', size: 'Small', accounts: 67, description: 'Healthcare practice chart of accounts' },
    { name: 'Financial Services', industry: 'Finance', size: 'Enterprise', accounts: 345, description: 'Financial services chart of accounts' },
    { name: 'Trading Company', industry: 'Trading', size: 'Medium', accounts: 123, description: 'Trading company chart of accounts' },
    { name: 'Restaurant Chain', industry: 'Food Service', size: 'Medium', accounts: 78, description: 'Restaurant chain chart of accounts' },
    { name: 'Construction Company', industry: 'Construction', size: 'Large', accounts: 189, description: 'Construction company chart of accounts' }
  ])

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
      case 'Success':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Success</Badge>
      case 'Partial':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Partial</Badge>
      case 'Failed':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Failed</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getAccountTypeColor = (type: string) => {
    switch (type) {
      case 'ASSET': return 'text-blue-600'
      case 'LIABILITIES': return 'text-red-600'
      case 'EQUITY': return 'text-green-600'
      case 'REVENUE': return 'text-purple-600'
      case 'EXPENSE': return 'text-orange-600'
      default: return 'text-gray-600'
    }
  }

  const handleImport = () => {
    console.log('Importing accounts:', importData)
    setShowImportDialog(false)
  }

  const handleExport = () => {
    console.log('Exporting accounts:', exportData)
    setShowExportDialog(false)
  }

  const handleBulkAction = () => {
    console.log('Performing bulk action:', bulkActions)
    setShowBulkManagement(false)
  }

  const handleTemplateImport = (template: any) => {
    console.log('Importing template:', template)
    setShowTemplates(false)
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                <Upload className="h-8 w-8 text-indigo-600" />
                Bulk Operations
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                📊 Financial Management &gt; ⚙️ Settings &gt; 📤 Bulk Operations
              </p>
            </div>
            <div className="flex gap-2 items-center">
              <Button variant="outline" onClick={() => setShowTemplates(true)}>
                <FolderOpen className="h-4 w-4 mr-2" />
                Templates
              </Button>
              'use client'

import { useState } from 'react'
import { 
  Upload, 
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
  Shield,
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
  Loader2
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

export default function BulkOperations() {
  const [activeTab, setActiveTab] = useState('import')
  const [showImportDialog, setShowImportDialog] = useState(false)
  const [showExportDialog, setShowExportDialog] = useState(false)
  const [showBulkManagement, setShowBulkManagement] = useState(false)
  const [showTemplates, setShowTemplates] = useState(false)

  const [importData, setImportData] = useState({
    importType: 'Excel',
    file: null,
    createNew: true,
    updateExisting: true,
    skipDuplicates: false,
    validateData: true
  })

  const [exportData, setExportData] = useState({
    exportFormat: 'Excel',
    includeHierarchy: true,
    includeBalances: true,
    includeGST: true,
    includeDescriptions: true,
    includeTransactions: false,
    accountType: 'All',
    accountStatus: 'All',
    dateRange: 'All'
  })

  const [bulkActions, setBulkActions] = useState({
    selectedAccounts: [],
    action: '',
    newValue: '',
    updateAll: true,
    updateOnlyCurrent: false,
    updateOnlyEmpty: false,
    validateChanges: true,
    showPreview: true,
    createBackup: true
  })

  const [selectedAccounts, setSelectedAccounts] = useState([
    { code: '1001', name: 'Cash in Hand', type: 'ASSET', status: 'Active', selected: true },
    { code: '1002', name: 'HDFC Bank', type: 'ASSET', status: 'Active', selected: true },
    { code: '1003', name: 'SBI Bank', type: 'ASSET', status: 'Active', selected: true },
    { code: '1010', name: 'Inventory', type: 'ASSET', status: 'Active', selected: true },
    { code: '1020', name: 'Accounts Receivable', type: 'ASSET', status: 'Active', selected: true },
    { code: '2001', name: 'Accounts Payable', type: 'LIABILITY', status: 'Active', selected: true },
    { code: '3001', name: 'Owner\'s Equity', type: 'EQUITY', status: 'Active', selected: true },
    { code: '4001', name: 'Sales Revenue', type: 'REVENUE', status: 'Active', selected: true },
    { code: '5001', name: 'Operating Expenses', type: 'EXPENSE', status: 'Active', selected: true }
  ])

  const [importHistory, setImportHistory] = useState([
    { date: '2024-03-20 14:30', operation: 'Import', fileName: 'accounts_import.xlsx', records: 156, status: 'Success' },
    { date: '2024-03-20 14:25', operation: 'Export', fileName: 'accounts_export.xlsx', records: 1247, status: 'Success' },
    { date: '2024-03-19 16:30', operation: 'Import', fileName: 'new_accounts.csv', records: 89, status: 'Success' },
    { date: '2024-03-19 16:25', operation: 'Export', fileName: 'chart_of_accounts.pdf', records: 1247, status: 'Success' },
    { date: '2024-03-18 14:20', operation: 'Import', fileName: 'bulk_accounts.xlsx', records: 234, status: 'Partial' },
    { date: '2024-03-18 14:15', operation: 'Export', fileName: 'accounts_backup.csv', records: 1247, status: 'Success' }
  ])

  const [templates, setTemplates] = useState([
    { name: 'Manufacturing Standard', industry: 'Manufacturing', size: 'Medium', accounts: 156, description: 'Standard manufacturing chart of accounts' },
    { name: 'IT Services Complete', industry: 'IT Services', size: 'Small', accounts: 89, description: 'Complete IT services chart of accounts' },
    { name: 'Retail Chain Template', industry: 'Retail', size: 'Large', accounts: 234, description: 'Retail chain chart of accounts' },
    { name: 'Healthcare Practice', industry: 'Healthcare', size: 'Small', accounts: 67, description: 'Healthcare practice chart of accounts' },
    { name: 'Financial Services', industry: 'Finance', size: 'Enterprise', accounts: 345, description: 'Financial services chart of accounts' },
    { name: 'Trading Company', industry: 'Trading', size: 'Medium', accounts: 123, description: 'Trading company chart of accounts' },
    { name: 'Restaurant Chain', industry: 'Food Service', size: 'Medium', accounts: 78, description: 'Restaurant chain chart of accounts' },
    { name: 'Construction Company', industry: 'Construction', size: 'Large', accounts: 189, description: 'Construction company chart of accounts' }
  ])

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
      case 'Success':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Success</Badge>
      case 'Partial':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Partial</Badge>
      case 'Failed':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Failed</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getAccountTypeColor = (type: string) => {
    switch (type) {
      case 'ASSET': return 'text-blue-600'
      case 'LIABILITIES': return 'text-red-600'
      case 'EQUITY': return 'text-green-600'
      case 'REVENUE': return 'text-purple-600'
      case 'EXPENSE': return 'text-orange-600'
      default: return 'text-gray-600'
    }
  }

  const handleImport = () => {
    console.log('Importing accounts:', importData)
    setShowImportDialog(false)
  }

  const handleExport = () => {
    console.log('Exporting accounts:', exportData)
    setShowExportDialog(false)
  }

  const handleBulkAction = () => {
    console.log('Performing bulk action:', bulkActions)
    setShowBulkManagement(false)
  }

  const handleTemplateImport = (template: any) => {
    console.log('Importing template:', template)
    setShowTemplates(false)
  }

  
  const handleRefreshCwclassNameh4w4mr2Refresh = () => {
    console.log('<RefreshCw className="h-4 w-4 mr-2" />
                Refresh clicked');
    // TODO: Implement <RefreshCw className="h-4 w-4 mr-2" />
                Refresh functionality
  };
return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                <Upload className="h-8 w-8 text-indigo-600" />
                Bulk Operations
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                📊 Financial Management &gt; ⚙️ Settings &gt; 📤 Bulk Operations
              </p>
            </div>
            <div className="flex gap-2 items-center">
              <Button variant="outline" onClick={() => setShowTemplates(true)}>
                <FolderOpen className="h-4 w-4 mr-2" />
                Templates
              </Button>
              <ButtonclassName="bg-indigo-600 hover:bg-indigo-700 text-white" onClick={handleRefreshCwclassNameh4w4mr2Refresh}>
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
            </div>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="import">Import Accounts</TabsTrigger>
            <TabsTrigger value="export">Export Accounts</TabsTrigger>
            <TabsTrigger value="management">Bulk Management</TabsTrigger>
            <TabsTrigger value="history">History</TabsTrigger>
          </TabsList>

          {/* Import Tab */}
          <TabsContent value="import" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Upload className="h-5 w-5 text-green-600" />
                  Import Accounts
                </CardTitle>
                <CardDescription>
                  Import accounts from Excel, CSV, or JSON files
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <Label htmlFor="importType">Import Type</Label>
                    <Select value={importData.importType} onValueChange={(value) => setImportData({...importData, importType: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Excel">Excel File</SelectItem>
                        <SelectItem value="CSV">CSV File</SelectItem>
                        <SelectItem value="JSON">JSON File</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                <div>
                    <Label htmlFor="file">File</Label>
                    <div className="flex gap-2">
                        <Input
                        id="file"
                          type="file"
                        accept=".xlsx,.csv,.json"
                        onChange={(e) => setImportData({...importData, file: e.target.files?.[0]})}
                      />
                      <Button variant="outline">
                        <FolderOpen className="h-4 w-4 mr-1" />
                        Browse
                      </Button>
                    </div>
                  </div>
                </div>

                    <div className="space-y-4">
                  <h4 className="font-semibold">Import Options</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="createNew" 
                        checked={importData.createNew}
                        onCheckedChange={(checked) => setImportData({...importData, createNew: checked as boolean})}
                      />
                      <Label htmlFor="createNew">Create new accounts</Label>
                          </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="updateExisting" 
                        checked={importData.updateExisting}
                        onCheckedChange={(checked) => setImportData({...importData, updateExisting: checked as boolean})}
                      />
                      <Label htmlFor="updateExisting">Update existing accounts</Label>
                        </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="skipDuplicates" 
                        checked={importData.skipDuplicates}
                        onCheckedChange={(checked) => setImportData({...importData, skipDuplicates: checked as boolean})}
                      />
                      <Label htmlFor="skipDuplicates">Skip duplicate accounts</Label>
                          </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="validateData" 
                        checked={importData.validateData}
                        onCheckedChange={(checked) => setImportData({...importData, validateData: checked as boolean})}
                      />
                      <Label htmlFor="validateData">Validate data before import</Label>
                    </div>
                  </div>
                    </div>

                <div className="space-y-4">
                  <h4 className="font-semibold">Field Mapping</h4>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-3 px-4 font-semibold">Excel Column</th>
                          <th className="text-left py-3 px-4 font-semibold">Chart of Accounts Field</th>
                          <th className="text-left py-3 px-4 font-semibold">Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-b">
                          <td className="py-3 px-4 font-mono">A (Code)</td>
                          <td className="py-3 px-4">Account Code</td>
                          <td className="py-3 px-4">
                            <Badge className="bg-green-100 text-green-800">Mapped</Badge>
                          </td>
                        </tr>
                        <tr className="border-b">
                          <td className="py-3 px-4 font-mono">B (Name)</td>
                          <td className="py-3 px-4">Account Name</td>
                          <td className="py-3 px-4">
                            <Badge className="bg-green-100 text-green-800">Mapped</Badge>
                          </td>
                        </tr>
                        <tr className="border-b">
                          <td className="py-3 px-4 font-mono">C (Type)</td>
                          <td className="py-3 px-4">Account Type</td>
                          <td className="py-3 px-4">
                            <Badge className="bg-green-100 text-green-800">Mapped</Badge>
                          </td>
                        </tr>
                        <tr className="border-b">
                          <td className="py-3 px-4 font-mono">D (Parent)</td>
                          <td className="py-3 px-4">Parent Account</td>
                          <td className="py-3 px-4">
                            <Badge className="bg-green-100 text-green-800">Mapped</Badge>
                          </td>
                        </tr>
                        <tr className="border-b">
                          <td className="py-3 px-4 font-mono">E (Balance)</td>
                          <td className="py-3 px-4">Opening Balance</td>
                          <td className="py-3 px-4">
                            <Badge className="bg-green-100 text-green-800">Mapped</Badge>
                          </td>
                        </tr>
                        <tr className="border-b">
                          <td className="py-3 px-4 font-mono">F (GST)</td>
                          <td className="py-3 px-4">GST Applicable</td>
                          <td className="py-3 px-4">
                            <Badge className="bg-green-100 text-green-800">Mapped</Badge>
                          </td>
                        </tr>
                        <tr className="border-b">
                          <td className="py-3 px-4 font-mono">G (Rate)</td>
                          <td className="py-3 px-4">GST Rate</td>
                          <td className="py-3 px-4">
                            <Badge className="bg-green-100 text-green-800">Mapped</Badge>
                          </td>
                        </tr>
                        <tr className="border-b">
                          <td className="py-3 px-4 font-mono">H (HSN)</td>
                          <td className="py-3 px-4">HSN Code</td>
                          <td className="py-3 px-4">
                            <Badge className="bg-green-100 text-green-800">Mapped</Badge>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="flex justify-end gap-4 items-center">
              <Button variant="outline">
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Preview Import
                  </Button>
                  <Button onClick={handleImport}>
                    <Upload className="h-4 w-4 mr-2" />
                    Start Import
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Export Tab */}
          <TabsContent value="export" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Download className="h-5 w-5 text-blue-600" />
                  Export Accounts
                </CardTitle>
                <CardDescription>
                  Export accounts to Excel, PDF, CSV, or JSON format
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="exportFormat">Export Format</Label>
                    <Select value={exportData.exportFormat} onValueChange={(value) => setExportData({...exportData, exportFormat: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Excel">Excel (.xlsx)</SelectItem>
                        <SelectItem value="PDF">PDF (.pdf)</SelectItem>
                        <SelectItem value="CSV">CSV (.csv)</SelectItem>
                        <SelectItem value="JSON">JSON (.json)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="accountType">Account Type</Label>
                    <Select value={exportData.accountType} onValueChange={(value) => setExportData({...exportData, accountType: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="All">All Types</SelectItem>
                        <SelectItem value="Assets">Assets</SelectItem>
                        <SelectItem value="Liabilities">Liabilities</SelectItem>
                        <SelectItem value="Equity">Equity</SelectItem>
                        <SelectItem value="Revenue">Revenue</SelectItem>
                        <SelectItem value="Expenses">Expenses</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="accountStatus">Account Status</Label>
                    <Select value={exportData.accountStatus} onValueChange={(value) => setExportData({...exportData, accountStatus: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="All">All Status</SelectItem>
                        <SelectItem value="Active">Active</SelectItem>
                        <SelectItem value="Inactive">Inactive</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="dateRange">Date Range</Label>
                    <Select value={exportData.dateRange} onValueChange={(value) => setExportData({...exportData, dateRange: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="All">All Dates</SelectItem>
                        <SelectItem value="Created">Created Date</SelectItem>
                        <SelectItem value="Modified">Modified Date</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h4 className="font-semibold">Export Options</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="includeHierarchy" 
                        checked={exportData.includeHierarchy}
                        onCheckedChange={(checked) => setExportData({...exportData, includeHierarchy: checked as boolean})}
                      />
                      <Label htmlFor="includeHierarchy">Include account hierarchy</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="includeBalances" 
                        checked={exportData.includeBalances}
                        onCheckedChange={(checked) => setExportData({...exportData, includeBalances: checked as boolean})}
                      />
                      <Label htmlFor="includeBalances">Include opening balances</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="includeGST" 
                        checked={exportData.includeGST}
                        onCheckedChange={(checked) => setExportData({...exportData, includeGST: checked as boolean})}
                      />
                      <Label htmlFor="includeGST">Include GST information</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="includeDescriptions" 
                        checked={exportData.includeDescriptions}
                        onCheckedChange={(checked) => setExportData({...exportData, includeDescriptions: checked as boolean})}
                      />
                      <Label htmlFor="includeDescriptions">Include account descriptions</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="includeTransactions" 
                        checked={exportData.includeTransactions}
                        onCheckedChange={(checked) => setExportData({...exportData, includeTransactions: checked as boolean})}
                      />
                      <Label htmlFor="includeTransactions">Include transaction history</Label>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end gap-4 items-center">
              <Button variant="outline">
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Preview Export
                  </Button>
                  <Button onClick={handleExport}>
                    <Download className="h-4 w-4 mr-2" />
                    Export Now
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Bulk Management Tab */}
          <TabsContent value="management" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5 text-purple-600" />
                  Bulk Account Management
                </CardTitle>
                <CardDescription>
                  Perform bulk operations on selected accounts
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <h4 className="font-semibold">Bulk Actions</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                      <Label htmlFor="selectedAccounts">Select Accounts</Label>
                      <Select value={bulkActions.selectedAccounts.length.toString()} onValueChange={(value) => setBulkActions({...bulkActions, selectedAccounts: []})}>
                    <SelectTrigger>
                          <SelectValue placeholder="All Active Accounts" />
                    </SelectTrigger>
                    <SelectContent>
                          <SelectItem value="all">All Active Accounts</SelectItem>
                          <SelectItem value="selected">Selected Accounts</SelectItem>
                          <SelectItem value="filtered">Filtered Accounts</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                      <Label htmlFor="action">Bulk Action</Label>
                      <Select value={bulkActions.action} onValueChange={(value) => setBulkActions({...bulkActions, action: value})}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select action" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="activate">Activate Selected Accounts</SelectItem>
                          <SelectItem value="deactivate">Deactivate Selected Accounts</SelectItem>
                          <SelectItem value="delete">Delete Selected Accounts</SelectItem>
                          <SelectItem value="updateProperties">Update Account Properties</SelectItem>
                          <SelectItem value="updateGST">Update GST Settings</SelectItem>
                          <SelectItem value="updateParent">Update Parent Account</SelectItem>
                          <SelectItem value="updateType">Update Account Type</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  
                  {bulkActions.action && (
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="newValue">New Value</Label>
                        <Input
                          id="newValue"
                          value={bulkActions.newValue}
                          onChange={(e) => setBulkActions({...bulkActions, newValue: e.target.value})}
                          placeholder="Enter new value"
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label>Update Options</Label>
                        <div className="space-y-2">
                          <div className="flex items-center space-x-2">
                            <Checkbox 
                              id="updateAll" 
                              checked={bulkActions.updateAll}
                              onCheckedChange={(checked) => setBulkActions({...bulkActions, updateAll: checked as boolean})}
                            />
                            <Label htmlFor="updateAll">Update all selected accounts</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                          <Checkbox 
                              id="updateOnlyCurrent" 
                              checked={bulkActions.updateOnlyCurrent}
                              onCheckedChange={(checked) => setBulkActions({...bulkActions, updateOnlyCurrent: checked as boolean})}
                            />
                            <Label htmlFor="updateOnlyCurrent">Update only accounts with current value</Label>
                            </div>
                          <div className="flex items-center space-x-2">
                            <Checkbox 
                              id="updateOnlyEmpty" 
                              checked={bulkActions.updateOnlyEmpty}
                              onCheckedChange={(checked) => setBulkActions({...bulkActions, updateOnlyEmpty: checked as boolean})}
                            />
                            <Label htmlFor="updateOnlyEmpty">Update only accounts without current value</Label>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold">Selected Accounts ({selectedAccounts.filter(a => a.selected).length} accounts selected)</h4>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-3 px-4 font-semibold">
                            <Checkbox 
                              checked={selectedAccounts.every(a => a.selected)}
                              onCheckedChange={(checked) => {
                                setSelectedAccounts(selectedAccounts.map(a => ({...a, selected: checked as boolean})))
                              }}
                            />
                          </th>
                          <th className="text-left py-3 px-4 font-semibold">Account Code</th>
                          <th className="text-left py-3 px-4 font-semibold">Account Name</th>
                          <th className="text-left py-3 px-4 font-semibold">Type</th>
                          <th className="text-left py-3 px-4 font-semibold">Status</th>
                          <th className="text-left py-3 px-4 font-semibold">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {selectedAccounts.map((account, index) => (
                          <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                            <td className="py-3 px-4">
                              <Checkbox 
                                checked={account.selected}
                                onCheckedChange={(checked) => {
                                  setSelectedAccounts(selectedAccounts.map((a, i) => 
                                    i === index ? {...a, selected: checked as boolean} : a
                                  ))
                                }}
                              />
                            </td>
                            <td className="py-3 px-4 font-mono">{account.code}</td>
                            <td className="py-3 px-4">{account.name}</td>
                            <td className="py-3 px-4">
                              <span className={`font-medium ${getAccountTypeColor(account.type)}`}>
                                {account.type}
                              </span>
                            </td>
                            <td className="py-3 px-4">
                              <Badge className="bg-green-100 text-green-800">Active</Badge>
                            </td>
                            <td className="py-3 px-4">
                              <div className="flex gap-2 items-center">
              <Button variant="ghost" size="sm">
                                  <Edit className="h-4 w-4" />
                                </Button>
                                <Button variant="ghost" size="sm" className="text-red-600">
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold">Bulk Operation Summary</h4>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">
                        {selectedAccounts.length}
                      </div>
                      <div className="text-sm text-gray-600">Total Accounts</div>
                    </div>
                    <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">
                        {selectedAccounts.filter(a => a.selected).length}
                      </div>
                      <div className="text-sm text-gray-600">Selected Accounts</div>
                    </div>
                    <div className="text-center p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-purple-600">
                        {selectedAccounts.filter(a => a.selected).length}
                  </div>
                      <div className="text-sm text-gray-600">Accounts to be Updated</div>
                    </div>
                    <div className="text-center p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-orange-600">
                        2-3 min
                      </div>
                      <div className="text-sm text-gray-600">Estimated Time</div>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end gap-4 items-center">
              <Button variant="outline">
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Preview Changes
                  </Button>
                  <Button onClick={handleBulkAction}>
                    <Settings className="h-4 w-4 mr-2" />
                    Start Bulk Update
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* History Tab */}
          <TabsContent value="history" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-gray-500" />
                  Import/Export History
                </CardTitle>
                <CardDescription>
                  View history of all import and export operations
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-semibold">Date/Time</th>
                        <th className="text-left py-3 px-4 font-semibold">Operation</th>
                        <th className="text-left py-3 px-4 font-semibold">File Name</th>
                        <th className="text-left py-3 px-4 font-semibold">Records</th>
                        <th className="text-left py-3 px-4 font-semibold">Status</th>
                        <th className="text-left py-3 px-4 font-semibold">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {importHistory.map((item, index) => (
                        <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                          <td className="py-3 px-4 font-mono text-sm">{item.date}</td>
                          <td className="py-3 px-4">
                            <Badge className={item.operation === 'Import' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'}>
                              {item.operation}
                            </Badge>
                          </td>
                          <td className="py-3 px-4 font-mono">{item.fileName}</td>
                          <td className="py-3 px-4">{item.records}</td>
                          <td className="py-3 px-4">{getStatusBadge(item.status)}</td>
                          <td className="py-3 px-4">
                            <div className="flex gap-2 items-center">
              <Button variant="ghost" size="sm">
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm">
                                <Download className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm" className="text-red-600">
                                <Trash2 className="h-4 w-4" />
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
          </TabsContent>
        </Tabs>

        {/* Templates Dialog */}
        <Dialog open={showTemplates} onOpenChange={setShowTemplates}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <FolderOpen className="h-5 w-5 text-blue-600" />
                Account Templates
              </DialogTitle>
              <DialogDescription>
                Choose from pre-built chart of accounts templates for different industries
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="templateFilter">Template</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="All Templates" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Templates</SelectItem>
                      <SelectItem value="manufacturing">Manufacturing</SelectItem>
                      <SelectItem value="trading">Trading</SelectItem>
                      <SelectItem value="service">Service</SelectItem>
                      <SelectItem value="retail">Retail</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="industryFilter">Industry</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="All Industries" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Industries</SelectItem>
                      <SelectItem value="it">IT</SelectItem>
                      <SelectItem value="healthcare">Healthcare</SelectItem>
                      <SelectItem value="finance">Finance</SelectItem>
                      <SelectItem value="manufacturing">Manufacturing</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="sizeFilter">Size</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="All Sizes" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Sizes</SelectItem>
                      <SelectItem value="small">Small</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="large">Large</SelectItem>
                      <SelectItem value="enterprise">Enterprise</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {templates.map((template, index) => (
                  <Card key={index} className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => handleTemplateImport(template)}>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold text-gray-900 dark:text-white">{template.name}</h3>
                        <Badge variant="outline">{template.size}</Badge>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{template.description}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Building className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-600">{template.industry}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <FileText className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-600">{template.accounts} accounts</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowTemplates(false)}>
                Cancel
              </Button>
              <Button>
                <Upload className="h-4 w-4 mr-2" />
                Import Template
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
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="import">Import Accounts</TabsTrigger>
            <TabsTrigger value="export">Export Accounts</TabsTrigger>
            <TabsTrigger value="management">Bulk Management</TabsTrigger>
            <TabsTrigger value="history">History</TabsTrigger>
          </TabsList>

          {/* Import Tab */}
          <TabsContent value="import" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Upload className="h-5 w-5 text-green-600" />
                  Import Accounts
                </CardTitle>
                <CardDescription>
                  Import accounts from Excel, CSV, or JSON files
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <Label htmlFor="importType">Import Type</Label>
                    <Select value={importData.importType} onValueChange={(value) => setImportData({...importData, importType: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Excel">Excel File</SelectItem>
                        <SelectItem value="CSV">CSV File</SelectItem>
                        <SelectItem value="JSON">JSON File</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                <div>
                    <Label htmlFor="file">File</Label>
                    <div className="flex gap-2">
                        <Input
                        id="file"
                          type="file"
                        accept=".xlsx,.csv,.json"
                        onChange={(e) => setImportData({...importData, file: e.target.files?.[0]})}
                      />
                      'use client'

import { useState } from 'react'
import { 
  Upload, 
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
  Shield,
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
  Loader2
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

export default function BulkOperations() {
  const [activeTab, setActiveTab] = useState('import')
  const [showImportDialog, setShowImportDialog] = useState(false)
  const [showExportDialog, setShowExportDialog] = useState(false)
  const [showBulkManagement, setShowBulkManagement] = useState(false)
  const [showTemplates, setShowTemplates] = useState(false)

  const [importData, setImportData] = useState({
    importType: 'Excel',
    file: null,
    createNew: true,
    updateExisting: true,
    skipDuplicates: false,
    validateData: true
  })

  const [exportData, setExportData] = useState({
    exportFormat: 'Excel',
    includeHierarchy: true,
    includeBalances: true,
    includeGST: true,
    includeDescriptions: true,
    includeTransactions: false,
    accountType: 'All',
    accountStatus: 'All',
    dateRange: 'All'
  })

  const [bulkActions, setBulkActions] = useState({
    selectedAccounts: [],
    action: '',
    newValue: '',
    updateAll: true,
    updateOnlyCurrent: false,
    updateOnlyEmpty: false,
    validateChanges: true,
    showPreview: true,
    createBackup: true
  })

  const [selectedAccounts, setSelectedAccounts] = useState([
    { code: '1001', name: 'Cash in Hand', type: 'ASSET', status: 'Active', selected: true },
    { code: '1002', name: 'HDFC Bank', type: 'ASSET', status: 'Active', selected: true },
    { code: '1003', name: 'SBI Bank', type: 'ASSET', status: 'Active', selected: true },
    { code: '1010', name: 'Inventory', type: 'ASSET', status: 'Active', selected: true },
    { code: '1020', name: 'Accounts Receivable', type: 'ASSET', status: 'Active', selected: true },
    { code: '2001', name: 'Accounts Payable', type: 'LIABILITY', status: 'Active', selected: true },
    { code: '3001', name: 'Owner\'s Equity', type: 'EQUITY', status: 'Active', selected: true },
    { code: '4001', name: 'Sales Revenue', type: 'REVENUE', status: 'Active', selected: true },
    { code: '5001', name: 'Operating Expenses', type: 'EXPENSE', status: 'Active', selected: true }
  ])

  const [importHistory, setImportHistory] = useState([
    { date: '2024-03-20 14:30', operation: 'Import', fileName: 'accounts_import.xlsx', records: 156, status: 'Success' },
    { date: '2024-03-20 14:25', operation: 'Export', fileName: 'accounts_export.xlsx', records: 1247, status: 'Success' },
    { date: '2024-03-19 16:30', operation: 'Import', fileName: 'new_accounts.csv', records: 89, status: 'Success' },
    { date: '2024-03-19 16:25', operation: 'Export', fileName: 'chart_of_accounts.pdf', records: 1247, status: 'Success' },
    { date: '2024-03-18 14:20', operation: 'Import', fileName: 'bulk_accounts.xlsx', records: 234, status: 'Partial' },
    { date: '2024-03-18 14:15', operation: 'Export', fileName: 'accounts_backup.csv', records: 1247, status: 'Success' }
  ])

  const [templates, setTemplates] = useState([
    { name: 'Manufacturing Standard', industry: 'Manufacturing', size: 'Medium', accounts: 156, description: 'Standard manufacturing chart of accounts' },
    { name: 'IT Services Complete', industry: 'IT Services', size: 'Small', accounts: 89, description: 'Complete IT services chart of accounts' },
    { name: 'Retail Chain Template', industry: 'Retail', size: 'Large', accounts: 234, description: 'Retail chain chart of accounts' },
    { name: 'Healthcare Practice', industry: 'Healthcare', size: 'Small', accounts: 67, description: 'Healthcare practice chart of accounts' },
    { name: 'Financial Services', industry: 'Finance', size: 'Enterprise', accounts: 345, description: 'Financial services chart of accounts' },
    { name: 'Trading Company', industry: 'Trading', size: 'Medium', accounts: 123, description: 'Trading company chart of accounts' },
    { name: 'Restaurant Chain', industry: 'Food Service', size: 'Medium', accounts: 78, description: 'Restaurant chain chart of accounts' },
    { name: 'Construction Company', industry: 'Construction', size: 'Large', accounts: 189, description: 'Construction company chart of accounts' }
  ])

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
      case 'Success':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Success</Badge>
      case 'Partial':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Partial</Badge>
      case 'Failed':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Failed</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getAccountTypeColor = (type: string) => {
    switch (type) {
      case 'ASSET': return 'text-blue-600'
      case 'LIABILITIES': return 'text-red-600'
      case 'EQUITY': return 'text-green-600'
      case 'REVENUE': return 'text-purple-600'
      case 'EXPENSE': return 'text-orange-600'
      default: return 'text-gray-600'
    }
  }

  const handleImport = () => {
    console.log('Importing accounts:', importData)
    setShowImportDialog(false)
  }

  const handleExport = () => {
    console.log('Exporting accounts:', exportData)
    setShowExportDialog(false)
  }

  const handleBulkAction = () => {
    console.log('Performing bulk action:', bulkActions)
    setShowBulkManagement(false)
  }

  const handleTemplateImport = (template: any) => {
    console.log('Importing template:', template)
    setShowTemplates(false)
  }

  
  const handleFolderOpenclassNameh4w4mr1Browse = () => {
    console.log('<FolderOpen className="h-4 w-4 mr-1" />
                        Browse clicked');
    // TODO: Implement <FolderOpen className="h-4 w-4 mr-1" />
                        Browse functionality
  };
return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                <Upload className="h-8 w-8 text-indigo-600" />
                Bulk Operations
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                📊 Financial Management &gt; ⚙️ Settings &gt; 📤 Bulk Operations
              </p>
            </div>
            <div className="flex gap-2 items-center">
              <Button variant="outline" onClick={() => setShowTemplates(true)}>
                <FolderOpen className="h-4 w-4 mr-2" />
                Templates
              </Button>
              <Button className="bg-indigo-600 hover:bg-indigo-700 text-white">
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
            </div>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="import">Import Accounts</TabsTrigger>
            <TabsTrigger value="export">Export Accounts</TabsTrigger>
            <TabsTrigger value="management">Bulk Management</TabsTrigger>
            <TabsTrigger value="history">History</TabsTrigger>
          </TabsList>

          {/* Import Tab */}
          <TabsContent value="import" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Upload className="h-5 w-5 text-green-600" />
                  Import Accounts
                </CardTitle>
                <CardDescription>
                  Import accounts from Excel, CSV, or JSON files
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <Label htmlFor="importType">Import Type</Label>
                    <Select value={importData.importType} onValueChange={(value) => setImportData({...importData, importType: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Excel">Excel File</SelectItem>
                        <SelectItem value="CSV">CSV File</SelectItem>
                        <SelectItem value="JSON">JSON File</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                <div>
                    <Label htmlFor="file">File</Label>
                    <div className="flex gap-2">
                        <Input
                        id="file"
                          type="file"
                        accept=".xlsx,.csv,.json"
                        onChange={(e) => setImportData({...importData, file: e.target.files?.[0]})}
                      />
                      <Buttonvariant="outline" onClick={handleFolderOpenclassNameh4w4mr1Browse}>
                        <FolderOpen className="h-4 w-4 mr-1" />
                        Browse
                      </Button>
                    </div>
                  </div>
                </div>

                    <div className="space-y-4">
                  <h4 className="font-semibold">Import Options</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="createNew" 
                        checked={importData.createNew}
                        onCheckedChange={(checked) => setImportData({...importData, createNew: checked as boolean})}
                      />
                      <Label htmlFor="createNew">Create new accounts</Label>
                          </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="updateExisting" 
                        checked={importData.updateExisting}
                        onCheckedChange={(checked) => setImportData({...importData, updateExisting: checked as boolean})}
                      />
                      <Label htmlFor="updateExisting">Update existing accounts</Label>
                        </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="skipDuplicates" 
                        checked={importData.skipDuplicates}
                        onCheckedChange={(checked) => setImportData({...importData, skipDuplicates: checked as boolean})}
                      />
                      <Label htmlFor="skipDuplicates">Skip duplicate accounts</Label>
                          </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="validateData" 
                        checked={importData.validateData}
                        onCheckedChange={(checked) => setImportData({...importData, validateData: checked as boolean})}
                      />
                      <Label htmlFor="validateData">Validate data before import</Label>
                    </div>
                  </div>
                    </div>

                <div className="space-y-4">
                  <h4 className="font-semibold">Field Mapping</h4>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-3 px-4 font-semibold">Excel Column</th>
                          <th className="text-left py-3 px-4 font-semibold">Chart of Accounts Field</th>
                          <th className="text-left py-3 px-4 font-semibold">Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-b">
                          <td className="py-3 px-4 font-mono">A (Code)</td>
                          <td className="py-3 px-4">Account Code</td>
                          <td className="py-3 px-4">
                            <Badge className="bg-green-100 text-green-800">Mapped</Badge>
                          </td>
                        </tr>
                        <tr className="border-b">
                          <td className="py-3 px-4 font-mono">B (Name)</td>
                          <td className="py-3 px-4">Account Name</td>
                          <td className="py-3 px-4">
                            <Badge className="bg-green-100 text-green-800">Mapped</Badge>
                          </td>
                        </tr>
                        <tr className="border-b">
                          <td className="py-3 px-4 font-mono">C (Type)</td>
                          <td className="py-3 px-4">Account Type</td>
                          <td className="py-3 px-4">
                            <Badge className="bg-green-100 text-green-800">Mapped</Badge>
                          </td>
                        </tr>
                        <tr className="border-b">
                          <td className="py-3 px-4 font-mono">D (Parent)</td>
                          <td className="py-3 px-4">Parent Account</td>
                          <td className="py-3 px-4">
                            <Badge className="bg-green-100 text-green-800">Mapped</Badge>
                          </td>
                        </tr>
                        <tr className="border-b">
                          <td className="py-3 px-4 font-mono">E (Balance)</td>
                          <td className="py-3 px-4">Opening Balance</td>
                          <td className="py-3 px-4">
                            <Badge className="bg-green-100 text-green-800">Mapped</Badge>
                          </td>
                        </tr>
                        <tr className="border-b">
                          <td className="py-3 px-4 font-mono">F (GST)</td>
                          <td className="py-3 px-4">GST Applicable</td>
                          <td className="py-3 px-4">
                            <Badge className="bg-green-100 text-green-800">Mapped</Badge>
                          </td>
                        </tr>
                        <tr className="border-b">
                          <td className="py-3 px-4 font-mono">G (Rate)</td>
                          <td className="py-3 px-4">GST Rate</td>
                          <td className="py-3 px-4">
                            <Badge className="bg-green-100 text-green-800">Mapped</Badge>
                          </td>
                        </tr>
                        <tr className="border-b">
                          <td className="py-3 px-4 font-mono">H (HSN)</td>
                          <td className="py-3 px-4">HSN Code</td>
                          <td className="py-3 px-4">
                            <Badge className="bg-green-100 text-green-800">Mapped</Badge>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="flex justify-end gap-4 items-center">
              <Button variant="outline">
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Preview Import
                  </Button>
                  <Button onClick={handleImport}>
                    <Upload className="h-4 w-4 mr-2" />
                    Start Import
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Export Tab */}
          <TabsContent value="export" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Download className="h-5 w-5 text-blue-600" />
                  Export Accounts
                </CardTitle>
                <CardDescription>
                  Export accounts to Excel, PDF, CSV, or JSON format
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="exportFormat">Export Format</Label>
                    <Select value={exportData.exportFormat} onValueChange={(value) => setExportData({...exportData, exportFormat: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Excel">Excel (.xlsx)</SelectItem>
                        <SelectItem value="PDF">PDF (.pdf)</SelectItem>
                        <SelectItem value="CSV">CSV (.csv)</SelectItem>
                        <SelectItem value="JSON">JSON (.json)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="accountType">Account Type</Label>
                    <Select value={exportData.accountType} onValueChange={(value) => setExportData({...exportData, accountType: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="All">All Types</SelectItem>
                        <SelectItem value="Assets">Assets</SelectItem>
                        <SelectItem value="Liabilities">Liabilities</SelectItem>
                        <SelectItem value="Equity">Equity</SelectItem>
                        <SelectItem value="Revenue">Revenue</SelectItem>
                        <SelectItem value="Expenses">Expenses</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="accountStatus">Account Status</Label>
                    <Select value={exportData.accountStatus} onValueChange={(value) => setExportData({...exportData, accountStatus: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="All">All Status</SelectItem>
                        <SelectItem value="Active">Active</SelectItem>
                        <SelectItem value="Inactive">Inactive</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="dateRange">Date Range</Label>
                    <Select value={exportData.dateRange} onValueChange={(value) => setExportData({...exportData, dateRange: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="All">All Dates</SelectItem>
                        <SelectItem value="Created">Created Date</SelectItem>
                        <SelectItem value="Modified">Modified Date</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h4 className="font-semibold">Export Options</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="includeHierarchy" 
                        checked={exportData.includeHierarchy}
                        onCheckedChange={(checked) => setExportData({...exportData, includeHierarchy: checked as boolean})}
                      />
                      <Label htmlFor="includeHierarchy">Include account hierarchy</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="includeBalances" 
                        checked={exportData.includeBalances}
                        onCheckedChange={(checked) => setExportData({...exportData, includeBalances: checked as boolean})}
                      />
                      <Label htmlFor="includeBalances">Include opening balances</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="includeGST" 
                        checked={exportData.includeGST}
                        onCheckedChange={(checked) => setExportData({...exportData, includeGST: checked as boolean})}
                      />
                      <Label htmlFor="includeGST">Include GST information</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="includeDescriptions" 
                        checked={exportData.includeDescriptions}
                        onCheckedChange={(checked) => setExportData({...exportData, includeDescriptions: checked as boolean})}
                      />
                      <Label htmlFor="includeDescriptions">Include account descriptions</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="includeTransactions" 
                        checked={exportData.includeTransactions}
                        onCheckedChange={(checked) => setExportData({...exportData, includeTransactions: checked as boolean})}
                      />
                      <Label htmlFor="includeTransactions">Include transaction history</Label>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end gap-4 items-center">
              <Button variant="outline">
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Preview Export
                  </Button>
                  <Button onClick={handleExport}>
                    <Download className="h-4 w-4 mr-2" />
                    Export Now
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Bulk Management Tab */}
          <TabsContent value="management" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5 text-purple-600" />
                  Bulk Account Management
                </CardTitle>
                <CardDescription>
                  Perform bulk operations on selected accounts
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <h4 className="font-semibold">Bulk Actions</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                      <Label htmlFor="selectedAccounts">Select Accounts</Label>
                      <Select value={bulkActions.selectedAccounts.length.toString()} onValueChange={(value) => setBulkActions({...bulkActions, selectedAccounts: []})}>
                    <SelectTrigger>
                          <SelectValue placeholder="All Active Accounts" />
                    </SelectTrigger>
                    <SelectContent>
                          <SelectItem value="all">All Active Accounts</SelectItem>
                          <SelectItem value="selected">Selected Accounts</SelectItem>
                          <SelectItem value="filtered">Filtered Accounts</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                      <Label htmlFor="action">Bulk Action</Label>
                      <Select value={bulkActions.action} onValueChange={(value) => setBulkActions({...bulkActions, action: value})}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select action" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="activate">Activate Selected Accounts</SelectItem>
                          <SelectItem value="deactivate">Deactivate Selected Accounts</SelectItem>
                          <SelectItem value="delete">Delete Selected Accounts</SelectItem>
                          <SelectItem value="updateProperties">Update Account Properties</SelectItem>
                          <SelectItem value="updateGST">Update GST Settings</SelectItem>
                          <SelectItem value="updateParent">Update Parent Account</SelectItem>
                          <SelectItem value="updateType">Update Account Type</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  
                  {bulkActions.action && (
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="newValue">New Value</Label>
                        <Input
                          id="newValue"
                          value={bulkActions.newValue}
                          onChange={(e) => setBulkActions({...bulkActions, newValue: e.target.value})}
                          placeholder="Enter new value"
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label>Update Options</Label>
                        <div className="space-y-2">
                          <div className="flex items-center space-x-2">
                            <Checkbox 
                              id="updateAll" 
                              checked={bulkActions.updateAll}
                              onCheckedChange={(checked) => setBulkActions({...bulkActions, updateAll: checked as boolean})}
                            />
                            <Label htmlFor="updateAll">Update all selected accounts</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                          <Checkbox 
                              id="updateOnlyCurrent" 
                              checked={bulkActions.updateOnlyCurrent}
                              onCheckedChange={(checked) => setBulkActions({...bulkActions, updateOnlyCurrent: checked as boolean})}
                            />
                            <Label htmlFor="updateOnlyCurrent">Update only accounts with current value</Label>
                            </div>
                          <div className="flex items-center space-x-2">
                            <Checkbox 
                              id="updateOnlyEmpty" 
                              checked={bulkActions.updateOnlyEmpty}
                              onCheckedChange={(checked) => setBulkActions({...bulkActions, updateOnlyEmpty: checked as boolean})}
                            />
                            <Label htmlFor="updateOnlyEmpty">Update only accounts without current value</Label>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold">Selected Accounts ({selectedAccounts.filter(a => a.selected).length} accounts selected)</h4>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-3 px-4 font-semibold">
                            <Checkbox 
                              checked={selectedAccounts.every(a => a.selected)}
                              onCheckedChange={(checked) => {
                                setSelectedAccounts(selectedAccounts.map(a => ({...a, selected: checked as boolean})))
                              }}
                            />
                          </th>
                          <th className="text-left py-3 px-4 font-semibold">Account Code</th>
                          <th className="text-left py-3 px-4 font-semibold">Account Name</th>
                          <th className="text-left py-3 px-4 font-semibold">Type</th>
                          <th className="text-left py-3 px-4 font-semibold">Status</th>
                          <th className="text-left py-3 px-4 font-semibold">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {selectedAccounts.map((account, index) => (
                          <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                            <td className="py-3 px-4">
                              <Checkbox 
                                checked={account.selected}
                                onCheckedChange={(checked) => {
                                  setSelectedAccounts(selectedAccounts.map((a, i) => 
                                    i === index ? {...a, selected: checked as boolean} : a
                                  ))
                                }}
                              />
                            </td>
                            <td className="py-3 px-4 font-mono">{account.code}</td>
                            <td className="py-3 px-4">{account.name}</td>
                            <td className="py-3 px-4">
                              <span className={`font-medium ${getAccountTypeColor(account.type)}`}>
                                {account.type}
                              </span>
                            </td>
                            <td className="py-3 px-4">
                              <Badge className="bg-green-100 text-green-800">Active</Badge>
                            </td>
                            <td className="py-3 px-4">
                              <div className="flex gap-2 items-center">
              <Button variant="ghost" size="sm">
                                  <Edit className="h-4 w-4" />
                                </Button>
                                <Button variant="ghost" size="sm" className="text-red-600">
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold">Bulk Operation Summary</h4>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">
                        {selectedAccounts.length}
                      </div>
                      <div className="text-sm text-gray-600">Total Accounts</div>
                    </div>
                    <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">
                        {selectedAccounts.filter(a => a.selected).length}
                      </div>
                      <div className="text-sm text-gray-600">Selected Accounts</div>
                    </div>
                    <div className="text-center p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-purple-600">
                        {selectedAccounts.filter(a => a.selected).length}
                  </div>
                      <div className="text-sm text-gray-600">Accounts to be Updated</div>
                    </div>
                    <div className="text-center p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-orange-600">
                        2-3 min
                      </div>
                      <div className="text-sm text-gray-600">Estimated Time</div>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end gap-4 items-center">
              <Button variant="outline">
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Preview Changes
                  </Button>
                  <Button onClick={handleBulkAction}>
                    <Settings className="h-4 w-4 mr-2" />
                    Start Bulk Update
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* History Tab */}
          <TabsContent value="history" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-gray-500" />
                  Import/Export History
                </CardTitle>
                <CardDescription>
                  View history of all import and export operations
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-semibold">Date/Time</th>
                        <th className="text-left py-3 px-4 font-semibold">Operation</th>
                        <th className="text-left py-3 px-4 font-semibold">File Name</th>
                        <th className="text-left py-3 px-4 font-semibold">Records</th>
                        <th className="text-left py-3 px-4 font-semibold">Status</th>
                        <th className="text-left py-3 px-4 font-semibold">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {importHistory.map((item, index) => (
                        <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                          <td className="py-3 px-4 font-mono text-sm">{item.date}</td>
                          <td className="py-3 px-4">
                            <Badge className={item.operation === 'Import' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'}>
                              {item.operation}
                            </Badge>
                          </td>
                          <td className="py-3 px-4 font-mono">{item.fileName}</td>
                          <td className="py-3 px-4">{item.records}</td>
                          <td className="py-3 px-4">{getStatusBadge(item.status)}</td>
                          <td className="py-3 px-4">
                            <div className="flex gap-2 items-center">
              <Button variant="ghost" size="sm">
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm">
                                <Download className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm" className="text-red-600">
                                <Trash2 className="h-4 w-4" />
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
          </TabsContent>
        </Tabs>

        {/* Templates Dialog */}
        <Dialog open={showTemplates} onOpenChange={setShowTemplates}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <FolderOpen className="h-5 w-5 text-blue-600" />
                Account Templates
              </DialogTitle>
              <DialogDescription>
                Choose from pre-built chart of accounts templates for different industries
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="templateFilter">Template</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="All Templates" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Templates</SelectItem>
                      <SelectItem value="manufacturing">Manufacturing</SelectItem>
                      <SelectItem value="trading">Trading</SelectItem>
                      <SelectItem value="service">Service</SelectItem>
                      <SelectItem value="retail">Retail</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="industryFilter">Industry</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="All Industries" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Industries</SelectItem>
                      <SelectItem value="it">IT</SelectItem>
                      <SelectItem value="healthcare">Healthcare</SelectItem>
                      <SelectItem value="finance">Finance</SelectItem>
                      <SelectItem value="manufacturing">Manufacturing</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="sizeFilter">Size</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="All Sizes" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Sizes</SelectItem>
                      <SelectItem value="small">Small</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="large">Large</SelectItem>
                      <SelectItem value="enterprise">Enterprise</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {templates.map((template, index) => (
                  <Card key={index} className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => handleTemplateImport(template)}>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold text-gray-900 dark:text-white">{template.name}</h3>
                        <Badge variant="outline">{template.size}</Badge>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{template.description}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Building className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-600">{template.industry}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <FileText className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-600">{template.accounts} accounts</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowTemplates(false)}>
                Cancel
              </Button>
              <Button>
                <Upload className="h-4 w-4 mr-2" />
                Import Template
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

                    <div className="space-y-4">
                  <h4 className="font-semibold">Import Options</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="createNew" 
                        checked={importData.createNew}
                        onCheckedChange={(checked) => setImportData({...importData, createNew: checked as boolean})}
                      />
                      <Label htmlFor="createNew">Create new accounts</Label>
                          </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="updateExisting" 
                        checked={importData.updateExisting}
                        onCheckedChange={(checked) => setImportData({...importData, updateExisting: checked as boolean})}
                      />
                      <Label htmlFor="updateExisting">Update existing accounts</Label>
                        </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="skipDuplicates" 
                        checked={importData.skipDuplicates}
                        onCheckedChange={(checked) => setImportData({...importData, skipDuplicates: checked as boolean})}
                      />
                      <Label htmlFor="skipDuplicates">Skip duplicate accounts</Label>
                          </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="validateData" 
                        checked={importData.validateData}
                        onCheckedChange={(checked) => setImportData({...importData, validateData: checked as boolean})}
                      />
                      <Label htmlFor="validateData">Validate data before import</Label>
                    </div>
                  </div>
                    </div>

                <div className="space-y-4">
                  <h4 className="font-semibold">Field Mapping</h4>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-3 px-4 font-semibold">Excel Column</th>
                          <th className="text-left py-3 px-4 font-semibold">Chart of Accounts Field</th>
                          <th className="text-left py-3 px-4 font-semibold">Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-b">
                          <td className="py-3 px-4 font-mono">A (Code)</td>
                          <td className="py-3 px-4">Account Code</td>
                          <td className="py-3 px-4">
                            <Badge className="bg-green-100 text-green-800">Mapped</Badge>
                          </td>
                        </tr>
                        <tr className="border-b">
                          <td className="py-3 px-4 font-mono">B (Name)</td>
                          <td className="py-3 px-4">Account Name</td>
                          <td className="py-3 px-4">
                            <Badge className="bg-green-100 text-green-800">Mapped</Badge>
                          </td>
                        </tr>
                        <tr className="border-b">
                          <td className="py-3 px-4 font-mono">C (Type)</td>
                          <td className="py-3 px-4">Account Type</td>
                          <td className="py-3 px-4">
                            <Badge className="bg-green-100 text-green-800">Mapped</Badge>
                          </td>
                        </tr>
                        <tr className="border-b">
                          <td className="py-3 px-4 font-mono">D (Parent)</td>
                          <td className="py-3 px-4">Parent Account</td>
                          <td className="py-3 px-4">
                            <Badge className="bg-green-100 text-green-800">Mapped</Badge>
                          </td>
                        </tr>
                        <tr className="border-b">
                          <td className="py-3 px-4 font-mono">E (Balance)</td>
                          <td className="py-3 px-4">Opening Balance</td>
                          <td className="py-3 px-4">
                            <Badge className="bg-green-100 text-green-800">Mapped</Badge>
                          </td>
                        </tr>
                        <tr className="border-b">
                          <td className="py-3 px-4 font-mono">F (GST)</td>
                          <td className="py-3 px-4">GST Applicable</td>
                          <td className="py-3 px-4">
                            <Badge className="bg-green-100 text-green-800">Mapped</Badge>
                          </td>
                        </tr>
                        <tr className="border-b">
                          <td className="py-3 px-4 font-mono">G (Rate)</td>
                          <td className="py-3 px-4">GST Rate</td>
                          <td className="py-3 px-4">
                            <Badge className="bg-green-100 text-green-800">Mapped</Badge>
                          </td>
                        </tr>
                        <tr className="border-b">
                          <td className="py-3 px-4 font-mono">H (HSN)</td>
                          <td className="py-3 px-4">HSN Code</td>
                          <td className="py-3 px-4">
                            <Badge className="bg-green-100 text-green-800">Mapped</Badge>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="flex justify-end gap-4 items-center">
              'use client'

import { useState } from 'react'
import { 
  Upload, 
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
  Shield,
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
  Loader2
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

export default function BulkOperations() {
  const [activeTab, setActiveTab] = useState('import')
  const [showImportDialog, setShowImportDialog] = useState(false)
  const [showExportDialog, setShowExportDialog] = useState(false)
  const [showBulkManagement, setShowBulkManagement] = useState(false)
  const [showTemplates, setShowTemplates] = useState(false)

  const [importData, setImportData] = useState({
    importType: 'Excel',
    file: null,
    createNew: true,
    updateExisting: true,
    skipDuplicates: false,
    validateData: true
  })

  const [exportData, setExportData] = useState({
    exportFormat: 'Excel',
    includeHierarchy: true,
    includeBalances: true,
    includeGST: true,
    includeDescriptions: true,
    includeTransactions: false,
    accountType: 'All',
    accountStatus: 'All',
    dateRange: 'All'
  })

  const [bulkActions, setBulkActions] = useState({
    selectedAccounts: [],
    action: '',
    newValue: '',
    updateAll: true,
    updateOnlyCurrent: false,
    updateOnlyEmpty: false,
    validateChanges: true,
    showPreview: true,
    createBackup: true
  })

  const [selectedAccounts, setSelectedAccounts] = useState([
    { code: '1001', name: 'Cash in Hand', type: 'ASSET', status: 'Active', selected: true },
    { code: '1002', name: 'HDFC Bank', type: 'ASSET', status: 'Active', selected: true },
    { code: '1003', name: 'SBI Bank', type: 'ASSET', status: 'Active', selected: true },
    { code: '1010', name: 'Inventory', type: 'ASSET', status: 'Active', selected: true },
    { code: '1020', name: 'Accounts Receivable', type: 'ASSET', status: 'Active', selected: true },
    { code: '2001', name: 'Accounts Payable', type: 'LIABILITY', status: 'Active', selected: true },
    { code: '3001', name: 'Owner\'s Equity', type: 'EQUITY', status: 'Active', selected: true },
    { code: '4001', name: 'Sales Revenue', type: 'REVENUE', status: 'Active', selected: true },
    { code: '5001', name: 'Operating Expenses', type: 'EXPENSE', status: 'Active', selected: true }
  ])

  const [importHistory, setImportHistory] = useState([
    { date: '2024-03-20 14:30', operation: 'Import', fileName: 'accounts_import.xlsx', records: 156, status: 'Success' },
    { date: '2024-03-20 14:25', operation: 'Export', fileName: 'accounts_export.xlsx', records: 1247, status: 'Success' },
    { date: '2024-03-19 16:30', operation: 'Import', fileName: 'new_accounts.csv', records: 89, status: 'Success' },
    { date: '2024-03-19 16:25', operation: 'Export', fileName: 'chart_of_accounts.pdf', records: 1247, status: 'Success' },
    { date: '2024-03-18 14:20', operation: 'Import', fileName: 'bulk_accounts.xlsx', records: 234, status: 'Partial' },
    { date: '2024-03-18 14:15', operation: 'Export', fileName: 'accounts_backup.csv', records: 1247, status: 'Success' }
  ])

  const [templates, setTemplates] = useState([
    { name: 'Manufacturing Standard', industry: 'Manufacturing', size: 'Medium', accounts: 156, description: 'Standard manufacturing chart of accounts' },
    { name: 'IT Services Complete', industry: 'IT Services', size: 'Small', accounts: 89, description: 'Complete IT services chart of accounts' },
    { name: 'Retail Chain Template', industry: 'Retail', size: 'Large', accounts: 234, description: 'Retail chain chart of accounts' },
    { name: 'Healthcare Practice', industry: 'Healthcare', size: 'Small', accounts: 67, description: 'Healthcare practice chart of accounts' },
    { name: 'Financial Services', industry: 'Finance', size: 'Enterprise', accounts: 345, description: 'Financial services chart of accounts' },
    { name: 'Trading Company', industry: 'Trading', size: 'Medium', accounts: 123, description: 'Trading company chart of accounts' },
    { name: 'Restaurant Chain', industry: 'Food Service', size: 'Medium', accounts: 78, description: 'Restaurant chain chart of accounts' },
    { name: 'Construction Company', industry: 'Construction', size: 'Large', accounts: 189, description: 'Construction company chart of accounts' }
  ])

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
      case 'Success':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Success</Badge>
      case 'Partial':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Partial</Badge>
      case 'Failed':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Failed</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getAccountTypeColor = (type: string) => {
    switch (type) {
      case 'ASSET': return 'text-blue-600'
      case 'LIABILITIES': return 'text-red-600'
      case 'EQUITY': return 'text-green-600'
      case 'REVENUE': return 'text-purple-600'
      case 'EXPENSE': return 'text-orange-600'
      default: return 'text-gray-600'
    }
  }

  const handleImport = () => {
    console.log('Importing accounts:', importData)
    setShowImportDialog(false)
  }

  const handleExport = () => {
    console.log('Exporting accounts:', exportData)
    setShowExportDialog(false)
  }

  const handleBulkAction = () => {
    console.log('Performing bulk action:', bulkActions)
    setShowBulkManagement(false)
  }

  const handleTemplateImport = (template: any) => {
    console.log('Importing template:', template)
    setShowTemplates(false)
  }

  
  const handleRefreshCwclassNameh4w4mr2PreviewImport = () => {
    console.log('<RefreshCw className="h-4 w-4 mr-2" />
                    Preview Import clicked');
    // TODO: Implement <RefreshCw className="h-4 w-4 mr-2" />
                    Preview Import functionality
  };
return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                <Upload className="h-8 w-8 text-indigo-600" />
                Bulk Operations
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                📊 Financial Management &gt; ⚙️ Settings &gt; 📤 Bulk Operations
              </p>
            </div>
            <div className="flex gap-2 items-center">
              <Button variant="outline" onClick={() => setShowTemplates(true)}>
                <FolderOpen className="h-4 w-4 mr-2" />
                Templates
              </Button>
              <Button className="bg-indigo-600 hover:bg-indigo-700 text-white">
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
            </div>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="import">Import Accounts</TabsTrigger>
            <TabsTrigger value="export">Export Accounts</TabsTrigger>
            <TabsTrigger value="management">Bulk Management</TabsTrigger>
            <TabsTrigger value="history">History</TabsTrigger>
          </TabsList>

          {/* Import Tab */}
          <TabsContent value="import" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Upload className="h-5 w-5 text-green-600" />
                  Import Accounts
                </CardTitle>
                <CardDescription>
                  Import accounts from Excel, CSV, or JSON files
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <Label htmlFor="importType">Import Type</Label>
                    <Select value={importData.importType} onValueChange={(value) => setImportData({...importData, importType: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Excel">Excel File</SelectItem>
                        <SelectItem value="CSV">CSV File</SelectItem>
                        <SelectItem value="JSON">JSON File</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                <div>
                    <Label htmlFor="file">File</Label>
                    <div className="flex gap-2">
                        <Input
                        id="file"
                          type="file"
                        accept=".xlsx,.csv,.json"
                        onChange={(e) => setImportData({...importData, file: e.target.files?.[0]})}
                      />
                      <Button variant="outline">
                        <FolderOpen className="h-4 w-4 mr-1" />
                        Browse
                      </Button>
                    </div>
                  </div>
                </div>

                    <div className="space-y-4">
                  <h4 className="font-semibold">Import Options</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="createNew" 
                        checked={importData.createNew}
                        onCheckedChange={(checked) => setImportData({...importData, createNew: checked as boolean})}
                      />
                      <Label htmlFor="createNew">Create new accounts</Label>
                          </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="updateExisting" 
                        checked={importData.updateExisting}
                        onCheckedChange={(checked) => setImportData({...importData, updateExisting: checked as boolean})}
                      />
                      <Label htmlFor="updateExisting">Update existing accounts</Label>
                        </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="skipDuplicates" 
                        checked={importData.skipDuplicates}
                        onCheckedChange={(checked) => setImportData({...importData, skipDuplicates: checked as boolean})}
                      />
                      <Label htmlFor="skipDuplicates">Skip duplicate accounts</Label>
                          </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="validateData" 
                        checked={importData.validateData}
                        onCheckedChange={(checked) => setImportData({...importData, validateData: checked as boolean})}
                      />
                      <Label htmlFor="validateData">Validate data before import</Label>
                    </div>
                  </div>
                    </div>

                <div className="space-y-4">
                  <h4 className="font-semibold">Field Mapping</h4>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-3 px-4 font-semibold">Excel Column</th>
                          <th className="text-left py-3 px-4 font-semibold">Chart of Accounts Field</th>
                          <th className="text-left py-3 px-4 font-semibold">Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-b">
                          <td className="py-3 px-4 font-mono">A (Code)</td>
                          <td className="py-3 px-4">Account Code</td>
                          <td className="py-3 px-4">
                            <Badge className="bg-green-100 text-green-800">Mapped</Badge>
                          </td>
                        </tr>
                        <tr className="border-b">
                          <td className="py-3 px-4 font-mono">B (Name)</td>
                          <td className="py-3 px-4">Account Name</td>
                          <td className="py-3 px-4">
                            <Badge className="bg-green-100 text-green-800">Mapped</Badge>
                          </td>
                        </tr>
                        <tr className="border-b">
                          <td className="py-3 px-4 font-mono">C (Type)</td>
                          <td className="py-3 px-4">Account Type</td>
                          <td className="py-3 px-4">
                            <Badge className="bg-green-100 text-green-800">Mapped</Badge>
                          </td>
                        </tr>
                        <tr className="border-b">
                          <td className="py-3 px-4 font-mono">D (Parent)</td>
                          <td className="py-3 px-4">Parent Account</td>
                          <td className="py-3 px-4">
                            <Badge className="bg-green-100 text-green-800">Mapped</Badge>
                          </td>
                        </tr>
                        <tr className="border-b">
                          <td className="py-3 px-4 font-mono">E (Balance)</td>
                          <td className="py-3 px-4">Opening Balance</td>
                          <td className="py-3 px-4">
                            <Badge className="bg-green-100 text-green-800">Mapped</Badge>
                          </td>
                        </tr>
                        <tr className="border-b">
                          <td className="py-3 px-4 font-mono">F (GST)</td>
                          <td className="py-3 px-4">GST Applicable</td>
                          <td className="py-3 px-4">
                            <Badge className="bg-green-100 text-green-800">Mapped</Badge>
                          </td>
                        </tr>
                        <tr className="border-b">
                          <td className="py-3 px-4 font-mono">G (Rate)</td>
                          <td className="py-3 px-4">GST Rate</td>
                          <td className="py-3 px-4">
                            <Badge className="bg-green-100 text-green-800">Mapped</Badge>
                          </td>
                        </tr>
                        <tr className="border-b">
                          <td className="py-3 px-4 font-mono">H (HSN)</td>
                          <td className="py-3 px-4">HSN Code</td>
                          <td className="py-3 px-4">
                            <Badge className="bg-green-100 text-green-800">Mapped</Badge>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="flex justify-end gap-4 items-center">
              <Buttonvariant="outline" onClick={handleRefreshCwclassNameh4w4mr2PreviewImport}>
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Preview Import
                  </Button>
                  <Button onClick={handleImport}>
                    <Upload className="h-4 w-4 mr-2" />
                    Start Import
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Export Tab */}
          <TabsContent value="export" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Download className="h-5 w-5 text-blue-600" />
                  Export Accounts
                </CardTitle>
                <CardDescription>
                  Export accounts to Excel, PDF, CSV, or JSON format
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="exportFormat">Export Format</Label>
                    <Select value={exportData.exportFormat} onValueChange={(value) => setExportData({...exportData, exportFormat: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Excel">Excel (.xlsx)</SelectItem>
                        <SelectItem value="PDF">PDF (.pdf)</SelectItem>
                        <SelectItem value="CSV">CSV (.csv)</SelectItem>
                        <SelectItem value="JSON">JSON (.json)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="accountType">Account Type</Label>
                    <Select value={exportData.accountType} onValueChange={(value) => setExportData({...exportData, accountType: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="All">All Types</SelectItem>
                        <SelectItem value="Assets">Assets</SelectItem>
                        <SelectItem value="Liabilities">Liabilities</SelectItem>
                        <SelectItem value="Equity">Equity</SelectItem>
                        <SelectItem value="Revenue">Revenue</SelectItem>
                        <SelectItem value="Expenses">Expenses</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="accountStatus">Account Status</Label>
                    <Select value={exportData.accountStatus} onValueChange={(value) => setExportData({...exportData, accountStatus: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="All">All Status</SelectItem>
                        <SelectItem value="Active">Active</SelectItem>
                        <SelectItem value="Inactive">Inactive</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="dateRange">Date Range</Label>
                    <Select value={exportData.dateRange} onValueChange={(value) => setExportData({...exportData, dateRange: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="All">All Dates</SelectItem>
                        <SelectItem value="Created">Created Date</SelectItem>
                        <SelectItem value="Modified">Modified Date</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h4 className="font-semibold">Export Options</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="includeHierarchy" 
                        checked={exportData.includeHierarchy}
                        onCheckedChange={(checked) => setExportData({...exportData, includeHierarchy: checked as boolean})}
                      />
                      <Label htmlFor="includeHierarchy">Include account hierarchy</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="includeBalances" 
                        checked={exportData.includeBalances}
                        onCheckedChange={(checked) => setExportData({...exportData, includeBalances: checked as boolean})}
                      />
                      <Label htmlFor="includeBalances">Include opening balances</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="includeGST" 
                        checked={exportData.includeGST}
                        onCheckedChange={(checked) => setExportData({...exportData, includeGST: checked as boolean})}
                      />
                      <Label htmlFor="includeGST">Include GST information</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="includeDescriptions" 
                        checked={exportData.includeDescriptions}
                        onCheckedChange={(checked) => setExportData({...exportData, includeDescriptions: checked as boolean})}
                      />
                      <Label htmlFor="includeDescriptions">Include account descriptions</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="includeTransactions" 
                        checked={exportData.includeTransactions}
                        onCheckedChange={(checked) => setExportData({...exportData, includeTransactions: checked as boolean})}
                      />
                      <Label htmlFor="includeTransactions">Include transaction history</Label>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end gap-4 items-center">
              <Button variant="outline">
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Preview Export
                  </Button>
                  <Button onClick={handleExport}>
                    <Download className="h-4 w-4 mr-2" />
                    Export Now
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Bulk Management Tab */}
          <TabsContent value="management" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5 text-purple-600" />
                  Bulk Account Management
                </CardTitle>
                <CardDescription>
                  Perform bulk operations on selected accounts
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <h4 className="font-semibold">Bulk Actions</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                      <Label htmlFor="selectedAccounts">Select Accounts</Label>
                      <Select value={bulkActions.selectedAccounts.length.toString()} onValueChange={(value) => setBulkActions({...bulkActions, selectedAccounts: []})}>
                    <SelectTrigger>
                          <SelectValue placeholder="All Active Accounts" />
                    </SelectTrigger>
                    <SelectContent>
                          <SelectItem value="all">All Active Accounts</SelectItem>
                          <SelectItem value="selected">Selected Accounts</SelectItem>
                          <SelectItem value="filtered">Filtered Accounts</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                      <Label htmlFor="action">Bulk Action</Label>
                      <Select value={bulkActions.action} onValueChange={(value) => setBulkActions({...bulkActions, action: value})}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select action" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="activate">Activate Selected Accounts</SelectItem>
                          <SelectItem value="deactivate">Deactivate Selected Accounts</SelectItem>
                          <SelectItem value="delete">Delete Selected Accounts</SelectItem>
                          <SelectItem value="updateProperties">Update Account Properties</SelectItem>
                          <SelectItem value="updateGST">Update GST Settings</SelectItem>
                          <SelectItem value="updateParent">Update Parent Account</SelectItem>
                          <SelectItem value="updateType">Update Account Type</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  
                  {bulkActions.action && (
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="newValue">New Value</Label>
                        <Input
                          id="newValue"
                          value={bulkActions.newValue}
                          onChange={(e) => setBulkActions({...bulkActions, newValue: e.target.value})}
                          placeholder="Enter new value"
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label>Update Options</Label>
                        <div className="space-y-2">
                          <div className="flex items-center space-x-2">
                            <Checkbox 
                              id="updateAll" 
                              checked={bulkActions.updateAll}
                              onCheckedChange={(checked) => setBulkActions({...bulkActions, updateAll: checked as boolean})}
                            />
                            <Label htmlFor="updateAll">Update all selected accounts</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                          <Checkbox 
                              id="updateOnlyCurrent" 
                              checked={bulkActions.updateOnlyCurrent}
                              onCheckedChange={(checked) => setBulkActions({...bulkActions, updateOnlyCurrent: checked as boolean})}
                            />
                            <Label htmlFor="updateOnlyCurrent">Update only accounts with current value</Label>
                            </div>
                          <div className="flex items-center space-x-2">
                            <Checkbox 
                              id="updateOnlyEmpty" 
                              checked={bulkActions.updateOnlyEmpty}
                              onCheckedChange={(checked) => setBulkActions({...bulkActions, updateOnlyEmpty: checked as boolean})}
                            />
                            <Label htmlFor="updateOnlyEmpty">Update only accounts without current value</Label>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold">Selected Accounts ({selectedAccounts.filter(a => a.selected).length} accounts selected)</h4>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-3 px-4 font-semibold">
                            <Checkbox 
                              checked={selectedAccounts.every(a => a.selected)}
                              onCheckedChange={(checked) => {
                                setSelectedAccounts(selectedAccounts.map(a => ({...a, selected: checked as boolean})))
                              }}
                            />
                          </th>
                          <th className="text-left py-3 px-4 font-semibold">Account Code</th>
                          <th className="text-left py-3 px-4 font-semibold">Account Name</th>
                          <th className="text-left py-3 px-4 font-semibold">Type</th>
                          <th className="text-left py-3 px-4 font-semibold">Status</th>
                          <th className="text-left py-3 px-4 font-semibold">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {selectedAccounts.map((account, index) => (
                          <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                            <td className="py-3 px-4">
                              <Checkbox 
                                checked={account.selected}
                                onCheckedChange={(checked) => {
                                  setSelectedAccounts(selectedAccounts.map((a, i) => 
                                    i === index ? {...a, selected: checked as boolean} : a
                                  ))
                                }}
                              />
                            </td>
                            <td className="py-3 px-4 font-mono">{account.code}</td>
                            <td className="py-3 px-4">{account.name}</td>
                            <td className="py-3 px-4">
                              <span className={`font-medium ${getAccountTypeColor(account.type)}`}>
                                {account.type}
                              </span>
                            </td>
                            <td className="py-3 px-4">
                              <Badge className="bg-green-100 text-green-800">Active</Badge>
                            </td>
                            <td className="py-3 px-4">
                              <div className="flex gap-2 items-center">
              <Button variant="ghost" size="sm">
                                  <Edit className="h-4 w-4" />
                                </Button>
                                <Button variant="ghost" size="sm" className="text-red-600">
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold">Bulk Operation Summary</h4>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">
                        {selectedAccounts.length}
                      </div>
                      <div className="text-sm text-gray-600">Total Accounts</div>
                    </div>
                    <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">
                        {selectedAccounts.filter(a => a.selected).length}
                      </div>
                      <div className="text-sm text-gray-600">Selected Accounts</div>
                    </div>
                    <div className="text-center p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-purple-600">
                        {selectedAccounts.filter(a => a.selected).length}
                  </div>
                      <div className="text-sm text-gray-600">Accounts to be Updated</div>
                    </div>
                    <div className="text-center p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-orange-600">
                        2-3 min
                      </div>
                      <div className="text-sm text-gray-600">Estimated Time</div>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end gap-4 items-center">
              <Button variant="outline">
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Preview Changes
                  </Button>
                  <Button onClick={handleBulkAction}>
                    <Settings className="h-4 w-4 mr-2" />
                    Start Bulk Update
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* History Tab */}
          <TabsContent value="history" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-gray-500" />
                  Import/Export History
                </CardTitle>
                <CardDescription>
                  View history of all import and export operations
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-semibold">Date/Time</th>
                        <th className="text-left py-3 px-4 font-semibold">Operation</th>
                        <th className="text-left py-3 px-4 font-semibold">File Name</th>
                        <th className="text-left py-3 px-4 font-semibold">Records</th>
                        <th className="text-left py-3 px-4 font-semibold">Status</th>
                        <th className="text-left py-3 px-4 font-semibold">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {importHistory.map((item, index) => (
                        <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                          <td className="py-3 px-4 font-mono text-sm">{item.date}</td>
                          <td className="py-3 px-4">
                            <Badge className={item.operation === 'Import' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'}>
                              {item.operation}
                            </Badge>
                          </td>
                          <td className="py-3 px-4 font-mono">{item.fileName}</td>
                          <td className="py-3 px-4">{item.records}</td>
                          <td className="py-3 px-4">{getStatusBadge(item.status)}</td>
                          <td className="py-3 px-4">
                            <div className="flex gap-2 items-center">
              <Button variant="ghost" size="sm">
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm">
                                <Download className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm" className="text-red-600">
                                <Trash2 className="h-4 w-4" />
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
          </TabsContent>
        </Tabs>

        {/* Templates Dialog */}
        <Dialog open={showTemplates} onOpenChange={setShowTemplates}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <FolderOpen className="h-5 w-5 text-blue-600" />
                Account Templates
              </DialogTitle>
              <DialogDescription>
                Choose from pre-built chart of accounts templates for different industries
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="templateFilter">Template</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="All Templates" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Templates</SelectItem>
                      <SelectItem value="manufacturing">Manufacturing</SelectItem>
                      <SelectItem value="trading">Trading</SelectItem>
                      <SelectItem value="service">Service</SelectItem>
                      <SelectItem value="retail">Retail</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="industryFilter">Industry</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="All Industries" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Industries</SelectItem>
                      <SelectItem value="it">IT</SelectItem>
                      <SelectItem value="healthcare">Healthcare</SelectItem>
                      <SelectItem value="finance">Finance</SelectItem>
                      <SelectItem value="manufacturing">Manufacturing</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="sizeFilter">Size</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="All Sizes" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Sizes</SelectItem>
                      <SelectItem value="small">Small</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="large">Large</SelectItem>
                      <SelectItem value="enterprise">Enterprise</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {templates.map((template, index) => (
                  <Card key={index} className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => handleTemplateImport(template)}>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold text-gray-900 dark:text-white">{template.name}</h3>
                        <Badge variant="outline">{template.size}</Badge>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{template.description}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Building className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-600">{template.industry}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <FileText className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-600">{template.accounts} accounts</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowTemplates(false)}>
                Cancel
              </Button>
              <Button>
                <Upload className="h-4 w-4 mr-2" />
                Import Template
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}
                  <Button onClick={handleImport}>
                    <Upload className="h-4 w-4 mr-2" />
                    Start Import
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Export Tab */}
          <TabsContent value="export" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Download className="h-5 w-5 text-blue-600" />
                  Export Accounts
                </CardTitle>
                <CardDescription>
                  Export accounts to Excel, PDF, CSV, or JSON format
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="exportFormat">Export Format</Label>
                    <Select value={exportData.exportFormat} onValueChange={(value) => setExportData({...exportData, exportFormat: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Excel">Excel (.xlsx)</SelectItem>
                        <SelectItem value="PDF">PDF (.pdf)</SelectItem>
                        <SelectItem value="CSV">CSV (.csv)</SelectItem>
                        <SelectItem value="JSON">JSON (.json)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="accountType">Account Type</Label>
                    <Select value={exportData.accountType} onValueChange={(value) => setExportData({...exportData, accountType: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="All">All Types</SelectItem>
                        <SelectItem value="Assets">Assets</SelectItem>
                        <SelectItem value="Liabilities">Liabilities</SelectItem>
                        <SelectItem value="Equity">Equity</SelectItem>
                        <SelectItem value="Revenue">Revenue</SelectItem>
                        <SelectItem value="Expenses">Expenses</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="accountStatus">Account Status</Label>
                    <Select value={exportData.accountStatus} onValueChange={(value) => setExportData({...exportData, accountStatus: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="All">All Status</SelectItem>
                        <SelectItem value="Active">Active</SelectItem>
                        <SelectItem value="Inactive">Inactive</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="dateRange">Date Range</Label>
                    <Select value={exportData.dateRange} onValueChange={(value) => setExportData({...exportData, dateRange: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="All">All Dates</SelectItem>
                        <SelectItem value="Created">Created Date</SelectItem>
                        <SelectItem value="Modified">Modified Date</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h4 className="font-semibold">Export Options</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="includeHierarchy" 
                        checked={exportData.includeHierarchy}
                        onCheckedChange={(checked) => setExportData({...exportData, includeHierarchy: checked as boolean})}
                      />
                      <Label htmlFor="includeHierarchy">Include account hierarchy</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="includeBalances" 
                        checked={exportData.includeBalances}
                        onCheckedChange={(checked) => setExportData({...exportData, includeBalances: checked as boolean})}
                      />
                      <Label htmlFor="includeBalances">Include opening balances</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="includeGST" 
                        checked={exportData.includeGST}
                        onCheckedChange={(checked) => setExportData({...exportData, includeGST: checked as boolean})}
                      />
                      <Label htmlFor="includeGST">Include GST information</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="includeDescriptions" 
                        checked={exportData.includeDescriptions}
                        onCheckedChange={(checked) => setExportData({...exportData, includeDescriptions: checked as boolean})}
                      />
                      <Label htmlFor="includeDescriptions">Include account descriptions</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="includeTransactions" 
                        checked={exportData.includeTransactions}
                        onCheckedChange={(checked) => setExportData({...exportData, includeTransactions: checked as boolean})}
                      />
                      <Label htmlFor="includeTransactions">Include transaction history</Label>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end gap-4 items-center">
              'use client'

import { useState } from 'react'
import { 
  Upload, 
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
  Shield,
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
  Loader2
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

export default function BulkOperations() {
  const [activeTab, setActiveTab] = useState('import')
  const [showImportDialog, setShowImportDialog] = useState(false)
  const [showExportDialog, setShowExportDialog] = useState(false)
  const [showBulkManagement, setShowBulkManagement] = useState(false)
  const [showTemplates, setShowTemplates] = useState(false)

  const [importData, setImportData] = useState({
    importType: 'Excel',
    file: null,
    createNew: true,
    updateExisting: true,
    skipDuplicates: false,
    validateData: true
  })

  const [exportData, setExportData] = useState({
    exportFormat: 'Excel',
    includeHierarchy: true,
    includeBalances: true,
    includeGST: true,
    includeDescriptions: true,
    includeTransactions: false,
    accountType: 'All',
    accountStatus: 'All',
    dateRange: 'All'
  })

  const [bulkActions, setBulkActions] = useState({
    selectedAccounts: [],
    action: '',
    newValue: '',
    updateAll: true,
    updateOnlyCurrent: false,
    updateOnlyEmpty: false,
    validateChanges: true,
    showPreview: true,
    createBackup: true
  })

  const [selectedAccounts, setSelectedAccounts] = useState([
    { code: '1001', name: 'Cash in Hand', type: 'ASSET', status: 'Active', selected: true },
    { code: '1002', name: 'HDFC Bank', type: 'ASSET', status: 'Active', selected: true },
    { code: '1003', name: 'SBI Bank', type: 'ASSET', status: 'Active', selected: true },
    { code: '1010', name: 'Inventory', type: 'ASSET', status: 'Active', selected: true },
    { code: '1020', name: 'Accounts Receivable', type: 'ASSET', status: 'Active', selected: true },
    { code: '2001', name: 'Accounts Payable', type: 'LIABILITY', status: 'Active', selected: true },
    { code: '3001', name: 'Owner\'s Equity', type: 'EQUITY', status: 'Active', selected: true },
    { code: '4001', name: 'Sales Revenue', type: 'REVENUE', status: 'Active', selected: true },
    { code: '5001', name: 'Operating Expenses', type: 'EXPENSE', status: 'Active', selected: true }
  ])

  const [importHistory, setImportHistory] = useState([
    { date: '2024-03-20 14:30', operation: 'Import', fileName: 'accounts_import.xlsx', records: 156, status: 'Success' },
    { date: '2024-03-20 14:25', operation: 'Export', fileName: 'accounts_export.xlsx', records: 1247, status: 'Success' },
    { date: '2024-03-19 16:30', operation: 'Import', fileName: 'new_accounts.csv', records: 89, status: 'Success' },
    { date: '2024-03-19 16:25', operation: 'Export', fileName: 'chart_of_accounts.pdf', records: 1247, status: 'Success' },
    { date: '2024-03-18 14:20', operation: 'Import', fileName: 'bulk_accounts.xlsx', records: 234, status: 'Partial' },
    { date: '2024-03-18 14:15', operation: 'Export', fileName: 'accounts_backup.csv', records: 1247, status: 'Success' }
  ])

  const [templates, setTemplates] = useState([
    { name: 'Manufacturing Standard', industry: 'Manufacturing', size: 'Medium', accounts: 156, description: 'Standard manufacturing chart of accounts' },
    { name: 'IT Services Complete', industry: 'IT Services', size: 'Small', accounts: 89, description: 'Complete IT services chart of accounts' },
    { name: 'Retail Chain Template', industry: 'Retail', size: 'Large', accounts: 234, description: 'Retail chain chart of accounts' },
    { name: 'Healthcare Practice', industry: 'Healthcare', size: 'Small', accounts: 67, description: 'Healthcare practice chart of accounts' },
    { name: 'Financial Services', industry: 'Finance', size: 'Enterprise', accounts: 345, description: 'Financial services chart of accounts' },
    { name: 'Trading Company', industry: 'Trading', size: 'Medium', accounts: 123, description: 'Trading company chart of accounts' },
    { name: 'Restaurant Chain', industry: 'Food Service', size: 'Medium', accounts: 78, description: 'Restaurant chain chart of accounts' },
    { name: 'Construction Company', industry: 'Construction', size: 'Large', accounts: 189, description: 'Construction company chart of accounts' }
  ])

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
      case 'Success':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Success</Badge>
      case 'Partial':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Partial</Badge>
      case 'Failed':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Failed</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getAccountTypeColor = (type: string) => {
    switch (type) {
      case 'ASSET': return 'text-blue-600'
      case 'LIABILITIES': return 'text-red-600'
      case 'EQUITY': return 'text-green-600'
      case 'REVENUE': return 'text-purple-600'
      case 'EXPENSE': return 'text-orange-600'
      default: return 'text-gray-600'
    }
  }

  const handleImport = () => {
    console.log('Importing accounts:', importData)
    setShowImportDialog(false)
  }

  const handleExport = () => {
    console.log('Exporting accounts:', exportData)
    setShowExportDialog(false)
  }

  const handleBulkAction = () => {
    console.log('Performing bulk action:', bulkActions)
    setShowBulkManagement(false)
  }

  const handleTemplateImport = (template: any) => {
    console.log('Importing template:', template)
    setShowTemplates(false)
  }

  
  const handleRefreshCwclassNameh4w4mr2PreviewExport = () => {
    console.log('<RefreshCw className="h-4 w-4 mr-2" />
                    Preview Export clicked');
    // TODO: Implement <RefreshCw className="h-4 w-4 mr-2" />
                    Preview Export functionality
  };
return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                <Upload className="h-8 w-8 text-indigo-600" />
                Bulk Operations
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                📊 Financial Management &gt; ⚙️ Settings &gt; 📤 Bulk Operations
              </p>
            </div>
            <div className="flex gap-2 items-center">
              <Button variant="outline" onClick={() => setShowTemplates(true)}>
                <FolderOpen className="h-4 w-4 mr-2" />
                Templates
              </Button>
              <Button className="bg-indigo-600 hover:bg-indigo-700 text-white">
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
            </div>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="import">Import Accounts</TabsTrigger>
            <TabsTrigger value="export">Export Accounts</TabsTrigger>
            <TabsTrigger value="management">Bulk Management</TabsTrigger>
            <TabsTrigger value="history">History</TabsTrigger>
          </TabsList>

          {/* Import Tab */}
          <TabsContent value="import" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Upload className="h-5 w-5 text-green-600" />
                  Import Accounts
                </CardTitle>
                <CardDescription>
                  Import accounts from Excel, CSV, or JSON files
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <Label htmlFor="importType">Import Type</Label>
                    <Select value={importData.importType} onValueChange={(value) => setImportData({...importData, importType: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Excel">Excel File</SelectItem>
                        <SelectItem value="CSV">CSV File</SelectItem>
                        <SelectItem value="JSON">JSON File</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                <div>
                    <Label htmlFor="file">File</Label>
                    <div className="flex gap-2">
                        <Input
                        id="file"
                          type="file"
                        accept=".xlsx,.csv,.json"
                        onChange={(e) => setImportData({...importData, file: e.target.files?.[0]})}
                      />
                      <Button variant="outline">
                        <FolderOpen className="h-4 w-4 mr-1" />
                        Browse
                      </Button>
                    </div>
                  </div>
                </div>

                    <div className="space-y-4">
                  <h4 className="font-semibold">Import Options</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="createNew" 
                        checked={importData.createNew}
                        onCheckedChange={(checked) => setImportData({...importData, createNew: checked as boolean})}
                      />
                      <Label htmlFor="createNew">Create new accounts</Label>
                          </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="updateExisting" 
                        checked={importData.updateExisting}
                        onCheckedChange={(checked) => setImportData({...importData, updateExisting: checked as boolean})}
                      />
                      <Label htmlFor="updateExisting">Update existing accounts</Label>
                        </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="skipDuplicates" 
                        checked={importData.skipDuplicates}
                        onCheckedChange={(checked) => setImportData({...importData, skipDuplicates: checked as boolean})}
                      />
                      <Label htmlFor="skipDuplicates">Skip duplicate accounts</Label>
                          </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="validateData" 
                        checked={importData.validateData}
                        onCheckedChange={(checked) => setImportData({...importData, validateData: checked as boolean})}
                      />
                      <Label htmlFor="validateData">Validate data before import</Label>
                    </div>
                  </div>
                    </div>

                <div className="space-y-4">
                  <h4 className="font-semibold">Field Mapping</h4>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-3 px-4 font-semibold">Excel Column</th>
                          <th className="text-left py-3 px-4 font-semibold">Chart of Accounts Field</th>
                          <th className="text-left py-3 px-4 font-semibold">Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-b">
                          <td className="py-3 px-4 font-mono">A (Code)</td>
                          <td className="py-3 px-4">Account Code</td>
                          <td className="py-3 px-4">
                            <Badge className="bg-green-100 text-green-800">Mapped</Badge>
                          </td>
                        </tr>
                        <tr className="border-b">
                          <td className="py-3 px-4 font-mono">B (Name)</td>
                          <td className="py-3 px-4">Account Name</td>
                          <td className="py-3 px-4">
                            <Badge className="bg-green-100 text-green-800">Mapped</Badge>
                          </td>
                        </tr>
                        <tr className="border-b">
                          <td className="py-3 px-4 font-mono">C (Type)</td>
                          <td className="py-3 px-4">Account Type</td>
                          <td className="py-3 px-4">
                            <Badge className="bg-green-100 text-green-800">Mapped</Badge>
                          </td>
                        </tr>
                        <tr className="border-b">
                          <td className="py-3 px-4 font-mono">D (Parent)</td>
                          <td className="py-3 px-4">Parent Account</td>
                          <td className="py-3 px-4">
                            <Badge className="bg-green-100 text-green-800">Mapped</Badge>
                          </td>
                        </tr>
                        <tr className="border-b">
                          <td className="py-3 px-4 font-mono">E (Balance)</td>
                          <td className="py-3 px-4">Opening Balance</td>
                          <td className="py-3 px-4">
                            <Badge className="bg-green-100 text-green-800">Mapped</Badge>
                          </td>
                        </tr>
                        <tr className="border-b">
                          <td className="py-3 px-4 font-mono">F (GST)</td>
                          <td className="py-3 px-4">GST Applicable</td>
                          <td className="py-3 px-4">
                            <Badge className="bg-green-100 text-green-800">Mapped</Badge>
                          </td>
                        </tr>
                        <tr className="border-b">
                          <td className="py-3 px-4 font-mono">G (Rate)</td>
                          <td className="py-3 px-4">GST Rate</td>
                          <td className="py-3 px-4">
                            <Badge className="bg-green-100 text-green-800">Mapped</Badge>
                          </td>
                        </tr>
                        <tr className="border-b">
                          <td className="py-3 px-4 font-mono">H (HSN)</td>
                          <td className="py-3 px-4">HSN Code</td>
                          <td className="py-3 px-4">
                            <Badge className="bg-green-100 text-green-800">Mapped</Badge>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="flex justify-end gap-4 items-center">
              <Button variant="outline">
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Preview Import
                  </Button>
                  <Button onClick={handleImport}>
                    <Upload className="h-4 w-4 mr-2" />
                    Start Import
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Export Tab */}
          <TabsContent value="export" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Download className="h-5 w-5 text-blue-600" />
                  Export Accounts
                </CardTitle>
                <CardDescription>
                  Export accounts to Excel, PDF, CSV, or JSON format
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="exportFormat">Export Format</Label>
                    <Select value={exportData.exportFormat} onValueChange={(value) => setExportData({...exportData, exportFormat: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Excel">Excel (.xlsx)</SelectItem>
                        <SelectItem value="PDF">PDF (.pdf)</SelectItem>
                        <SelectItem value="CSV">CSV (.csv)</SelectItem>
                        <SelectItem value="JSON">JSON (.json)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="accountType">Account Type</Label>
                    <Select value={exportData.accountType} onValueChange={(value) => setExportData({...exportData, accountType: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="All">All Types</SelectItem>
                        <SelectItem value="Assets">Assets</SelectItem>
                        <SelectItem value="Liabilities">Liabilities</SelectItem>
                        <SelectItem value="Equity">Equity</SelectItem>
                        <SelectItem value="Revenue">Revenue</SelectItem>
                        <SelectItem value="Expenses">Expenses</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="accountStatus">Account Status</Label>
                    <Select value={exportData.accountStatus} onValueChange={(value) => setExportData({...exportData, accountStatus: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="All">All Status</SelectItem>
                        <SelectItem value="Active">Active</SelectItem>
                        <SelectItem value="Inactive">Inactive</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="dateRange">Date Range</Label>
                    <Select value={exportData.dateRange} onValueChange={(value) => setExportData({...exportData, dateRange: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="All">All Dates</SelectItem>
                        <SelectItem value="Created">Created Date</SelectItem>
                        <SelectItem value="Modified">Modified Date</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h4 className="font-semibold">Export Options</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="includeHierarchy" 
                        checked={exportData.includeHierarchy}
                        onCheckedChange={(checked) => setExportData({...exportData, includeHierarchy: checked as boolean})}
                      />
                      <Label htmlFor="includeHierarchy">Include account hierarchy</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="includeBalances" 
                        checked={exportData.includeBalances}
                        onCheckedChange={(checked) => setExportData({...exportData, includeBalances: checked as boolean})}
                      />
                      <Label htmlFor="includeBalances">Include opening balances</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="includeGST" 
                        checked={exportData.includeGST}
                        onCheckedChange={(checked) => setExportData({...exportData, includeGST: checked as boolean})}
                      />
                      <Label htmlFor="includeGST">Include GST information</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="includeDescriptions" 
                        checked={exportData.includeDescriptions}
                        onCheckedChange={(checked) => setExportData({...exportData, includeDescriptions: checked as boolean})}
                      />
                      <Label htmlFor="includeDescriptions">Include account descriptions</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="includeTransactions" 
                        checked={exportData.includeTransactions}
                        onCheckedChange={(checked) => setExportData({...exportData, includeTransactions: checked as boolean})}
                      />
                      <Label htmlFor="includeTransactions">Include transaction history</Label>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end gap-4 items-center">
              <Buttonvariant="outline" onClick={handleRefreshCwclassNameh4w4mr2PreviewExport}>
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Preview Export
                  </Button>
                  <Button onClick={handleExport}>
                    <Download className="h-4 w-4 mr-2" />
                    Export Now
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Bulk Management Tab */}
          <TabsContent value="management" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5 text-purple-600" />
                  Bulk Account Management
                </CardTitle>
                <CardDescription>
                  Perform bulk operations on selected accounts
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <h4 className="font-semibold">Bulk Actions</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                      <Label htmlFor="selectedAccounts">Select Accounts</Label>
                      <Select value={bulkActions.selectedAccounts.length.toString()} onValueChange={(value) => setBulkActions({...bulkActions, selectedAccounts: []})}>
                    <SelectTrigger>
                          <SelectValue placeholder="All Active Accounts" />
                    </SelectTrigger>
                    <SelectContent>
                          <SelectItem value="all">All Active Accounts</SelectItem>
                          <SelectItem value="selected">Selected Accounts</SelectItem>
                          <SelectItem value="filtered">Filtered Accounts</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                      <Label htmlFor="action">Bulk Action</Label>
                      <Select value={bulkActions.action} onValueChange={(value) => setBulkActions({...bulkActions, action: value})}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select action" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="activate">Activate Selected Accounts</SelectItem>
                          <SelectItem value="deactivate">Deactivate Selected Accounts</SelectItem>
                          <SelectItem value="delete">Delete Selected Accounts</SelectItem>
                          <SelectItem value="updateProperties">Update Account Properties</SelectItem>
                          <SelectItem value="updateGST">Update GST Settings</SelectItem>
                          <SelectItem value="updateParent">Update Parent Account</SelectItem>
                          <SelectItem value="updateType">Update Account Type</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  
                  {bulkActions.action && (
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="newValue">New Value</Label>
                        <Input
                          id="newValue"
                          value={bulkActions.newValue}
                          onChange={(e) => setBulkActions({...bulkActions, newValue: e.target.value})}
                          placeholder="Enter new value"
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label>Update Options</Label>
                        <div className="space-y-2">
                          <div className="flex items-center space-x-2">
                            <Checkbox 
                              id="updateAll" 
                              checked={bulkActions.updateAll}
                              onCheckedChange={(checked) => setBulkActions({...bulkActions, updateAll: checked as boolean})}
                            />
                            <Label htmlFor="updateAll">Update all selected accounts</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                          <Checkbox 
                              id="updateOnlyCurrent" 
                              checked={bulkActions.updateOnlyCurrent}
                              onCheckedChange={(checked) => setBulkActions({...bulkActions, updateOnlyCurrent: checked as boolean})}
                            />
                            <Label htmlFor="updateOnlyCurrent">Update only accounts with current value</Label>
                            </div>
                          <div className="flex items-center space-x-2">
                            <Checkbox 
                              id="updateOnlyEmpty" 
                              checked={bulkActions.updateOnlyEmpty}
                              onCheckedChange={(checked) => setBulkActions({...bulkActions, updateOnlyEmpty: checked as boolean})}
                            />
                            <Label htmlFor="updateOnlyEmpty">Update only accounts without current value</Label>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold">Selected Accounts ({selectedAccounts.filter(a => a.selected).length} accounts selected)</h4>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-3 px-4 font-semibold">
                            <Checkbox 
                              checked={selectedAccounts.every(a => a.selected)}
                              onCheckedChange={(checked) => {
                                setSelectedAccounts(selectedAccounts.map(a => ({...a, selected: checked as boolean})))
                              }}
                            />
                          </th>
                          <th className="text-left py-3 px-4 font-semibold">Account Code</th>
                          <th className="text-left py-3 px-4 font-semibold">Account Name</th>
                          <th className="text-left py-3 px-4 font-semibold">Type</th>
                          <th className="text-left py-3 px-4 font-semibold">Status</th>
                          <th className="text-left py-3 px-4 font-semibold">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {selectedAccounts.map((account, index) => (
                          <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                            <td className="py-3 px-4">
                              <Checkbox 
                                checked={account.selected}
                                onCheckedChange={(checked) => {
                                  setSelectedAccounts(selectedAccounts.map((a, i) => 
                                    i === index ? {...a, selected: checked as boolean} : a
                                  ))
                                }}
                              />
                            </td>
                            <td className="py-3 px-4 font-mono">{account.code}</td>
                            <td className="py-3 px-4">{account.name}</td>
                            <td className="py-3 px-4">
                              <span className={`font-medium ${getAccountTypeColor(account.type)}`}>
                                {account.type}
                              </span>
                            </td>
                            <td className="py-3 px-4">
                              <Badge className="bg-green-100 text-green-800">Active</Badge>
                            </td>
                            <td className="py-3 px-4">
                              <div className="flex gap-2 items-center">
              <Button variant="ghost" size="sm">
                                  <Edit className="h-4 w-4" />
                                </Button>
                                <Button variant="ghost" size="sm" className="text-red-600">
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold">Bulk Operation Summary</h4>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">
                        {selectedAccounts.length}
                      </div>
                      <div className="text-sm text-gray-600">Total Accounts</div>
                    </div>
                    <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">
                        {selectedAccounts.filter(a => a.selected).length}
                      </div>
                      <div className="text-sm text-gray-600">Selected Accounts</div>
                    </div>
                    <div className="text-center p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-purple-600">
                        {selectedAccounts.filter(a => a.selected).length}
                  </div>
                      <div className="text-sm text-gray-600">Accounts to be Updated</div>
                    </div>
                    <div className="text-center p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-orange-600">
                        2-3 min
                      </div>
                      <div className="text-sm text-gray-600">Estimated Time</div>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end gap-4 items-center">
              <Button variant="outline">
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Preview Changes
                  </Button>
                  <Button onClick={handleBulkAction}>
                    <Settings className="h-4 w-4 mr-2" />
                    Start Bulk Update
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* History Tab */}
          <TabsContent value="history" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-gray-500" />
                  Import/Export History
                </CardTitle>
                <CardDescription>
                  View history of all import and export operations
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-semibold">Date/Time</th>
                        <th className="text-left py-3 px-4 font-semibold">Operation</th>
                        <th className="text-left py-3 px-4 font-semibold">File Name</th>
                        <th className="text-left py-3 px-4 font-semibold">Records</th>
                        <th className="text-left py-3 px-4 font-semibold">Status</th>
                        <th className="text-left py-3 px-4 font-semibold">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {importHistory.map((item, index) => (
                        <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                          <td className="py-3 px-4 font-mono text-sm">{item.date}</td>
                          <td className="py-3 px-4">
                            <Badge className={item.operation === 'Import' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'}>
                              {item.operation}
                            </Badge>
                          </td>
                          <td className="py-3 px-4 font-mono">{item.fileName}</td>
                          <td className="py-3 px-4">{item.records}</td>
                          <td className="py-3 px-4">{getStatusBadge(item.status)}</td>
                          <td className="py-3 px-4">
                            <div className="flex gap-2 items-center">
              <Button variant="ghost" size="sm">
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm">
                                <Download className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm" className="text-red-600">
                                <Trash2 className="h-4 w-4" />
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
          </TabsContent>
        </Tabs>

        {/* Templates Dialog */}
        <Dialog open={showTemplates} onOpenChange={setShowTemplates}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <FolderOpen className="h-5 w-5 text-blue-600" />
                Account Templates
              </DialogTitle>
              <DialogDescription>
                Choose from pre-built chart of accounts templates for different industries
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="templateFilter">Template</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="All Templates" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Templates</SelectItem>
                      <SelectItem value="manufacturing">Manufacturing</SelectItem>
                      <SelectItem value="trading">Trading</SelectItem>
                      <SelectItem value="service">Service</SelectItem>
                      <SelectItem value="retail">Retail</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="industryFilter">Industry</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="All Industries" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Industries</SelectItem>
                      <SelectItem value="it">IT</SelectItem>
                      <SelectItem value="healthcare">Healthcare</SelectItem>
                      <SelectItem value="finance">Finance</SelectItem>
                      <SelectItem value="manufacturing">Manufacturing</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="sizeFilter">Size</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="All Sizes" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Sizes</SelectItem>
                      <SelectItem value="small">Small</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="large">Large</SelectItem>
                      <SelectItem value="enterprise">Enterprise</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {templates.map((template, index) => (
                  <Card key={index} className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => handleTemplateImport(template)}>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold text-gray-900 dark:text-white">{template.name}</h3>
                        <Badge variant="outline">{template.size}</Badge>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{template.description}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Building className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-600">{template.industry}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <FileText className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-600">{template.accounts} accounts</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowTemplates(false)}>
                Cancel
              </Button>
              <Button>
                <Upload className="h-4 w-4 mr-2" />
                Import Template
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}
                  <Button onClick={handleExport}>
                    <Download className="h-4 w-4 mr-2" />
                    Export Now
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Bulk Management Tab */}
          <TabsContent value="management" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5 text-purple-600" />
                  Bulk Account Management
                </CardTitle>
                <CardDescription>
                  Perform bulk operations on selected accounts
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <h4 className="font-semibold">Bulk Actions</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                      <Label htmlFor="selectedAccounts">Select Accounts</Label>
                      <Select value={bulkActions.selectedAccounts.length.toString()} onValueChange={(value) => setBulkActions({...bulkActions, selectedAccounts: []})}>
                    <SelectTrigger>
                          <SelectValue placeholder="All Active Accounts" />
                    </SelectTrigger>
                    <SelectContent>
                          <SelectItem value="all">All Active Accounts</SelectItem>
                          <SelectItem value="selected">Selected Accounts</SelectItem>
                          <SelectItem value="filtered">Filtered Accounts</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                      <Label htmlFor="action">Bulk Action</Label>
                      <Select value={bulkActions.action} onValueChange={(value) => setBulkActions({...bulkActions, action: value})}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select action" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="activate">Activate Selected Accounts</SelectItem>
                          <SelectItem value="deactivate">Deactivate Selected Accounts</SelectItem>
                          <SelectItem value="delete">Delete Selected Accounts</SelectItem>
                          <SelectItem value="updateProperties">Update Account Properties</SelectItem>
                          <SelectItem value="updateGST">Update GST Settings</SelectItem>
                          <SelectItem value="updateParent">Update Parent Account</SelectItem>
                          <SelectItem value="updateType">Update Account Type</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  
                  {bulkActions.action && (
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="newValue">New Value</Label>
                        <Input
                          id="newValue"
                          value={bulkActions.newValue}
                          onChange={(e) => setBulkActions({...bulkActions, newValue: e.target.value})}
                          placeholder="Enter new value"
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label>Update Options</Label>
                        <div className="space-y-2">
                          <div className="flex items-center space-x-2">
                            <Checkbox 
                              id="updateAll" 
                              checked={bulkActions.updateAll}
                              onCheckedChange={(checked) => setBulkActions({...bulkActions, updateAll: checked as boolean})}
                            />
                            <Label htmlFor="updateAll">Update all selected accounts</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                          <Checkbox 
                              id="updateOnlyCurrent" 
                              checked={bulkActions.updateOnlyCurrent}
                              onCheckedChange={(checked) => setBulkActions({...bulkActions, updateOnlyCurrent: checked as boolean})}
                            />
                            <Label htmlFor="updateOnlyCurrent">Update only accounts with current value</Label>
                            </div>
                          <div className="flex items-center space-x-2">
                            <Checkbox 
                              id="updateOnlyEmpty" 
                              checked={bulkActions.updateOnlyEmpty}
                              onCheckedChange={(checked) => setBulkActions({...bulkActions, updateOnlyEmpty: checked as boolean})}
                            />
                            <Label htmlFor="updateOnlyEmpty">Update only accounts without current value</Label>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold">Selected Accounts ({selectedAccounts.filter(a => a.selected).length} accounts selected)</h4>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-3 px-4 font-semibold">
                            <Checkbox 
                              checked={selectedAccounts.every(a => a.selected)}
                              onCheckedChange={(checked) => {
                                setSelectedAccounts(selectedAccounts.map(a => ({...a, selected: checked as boolean})))
                              }}
                            />
                          </th>
                          <th className="text-left py-3 px-4 font-semibold">Account Code</th>
                          <th className="text-left py-3 px-4 font-semibold">Account Name</th>
                          <th className="text-left py-3 px-4 font-semibold">Type</th>
                          <th className="text-left py-3 px-4 font-semibold">Status</th>
                          <th className="text-left py-3 px-4 font-semibold">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {selectedAccounts.map((account, index) => (
                          <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                            <td className="py-3 px-4">
                              <Checkbox 
                                checked={account.selected}
                                onCheckedChange={(checked) => {
                                  setSelectedAccounts(selectedAccounts.map((a, i) => 
                                    i === index ? {...a, selected: checked as boolean} : a
                                  ))
                                }}
                              />
                            </td>
                            <td className="py-3 px-4 font-mono">{account.code}</td>
                            <td className="py-3 px-4">{account.name}</td>
                            <td className="py-3 px-4">
                              <span className={`font-medium ${getAccountTypeColor(account.type)}`}>
                                {account.type}
                              </span>
                            </td>
                            <td className="py-3 px-4">
                              <Badge className="bg-green-100 text-green-800">Active</Badge>
                            </td>
                            <td className="py-3 px-4">
                              <div className="flex gap-2 items-center">
              'use client'

import { useState } from 'react'
import { 
  Upload, 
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
  Shield,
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
  Loader2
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

export default function BulkOperations() {
  const [activeTab, setActiveTab] = useState('import')
  const [showImportDialog, setShowImportDialog] = useState(false)
  const [showExportDialog, setShowExportDialog] = useState(false)
  const [showBulkManagement, setShowBulkManagement] = useState(false)
  const [showTemplates, setShowTemplates] = useState(false)

  const [importData, setImportData] = useState({
    importType: 'Excel',
    file: null,
    createNew: true,
    updateExisting: true,
    skipDuplicates: false,
    validateData: true
  })

  const [exportData, setExportData] = useState({
    exportFormat: 'Excel',
    includeHierarchy: true,
    includeBalances: true,
    includeGST: true,
    includeDescriptions: true,
    includeTransactions: false,
    accountType: 'All',
    accountStatus: 'All',
    dateRange: 'All'
  })

  const [bulkActions, setBulkActions] = useState({
    selectedAccounts: [],
    action: '',
    newValue: '',
    updateAll: true,
    updateOnlyCurrent: false,
    updateOnlyEmpty: false,
    validateChanges: true,
    showPreview: true,
    createBackup: true
  })

  const [selectedAccounts, setSelectedAccounts] = useState([
    { code: '1001', name: 'Cash in Hand', type: 'ASSET', status: 'Active', selected: true },
    { code: '1002', name: 'HDFC Bank', type: 'ASSET', status: 'Active', selected: true },
    { code: '1003', name: 'SBI Bank', type: 'ASSET', status: 'Active', selected: true },
    { code: '1010', name: 'Inventory', type: 'ASSET', status: 'Active', selected: true },
    { code: '1020', name: 'Accounts Receivable', type: 'ASSET', status: 'Active', selected: true },
    { code: '2001', name: 'Accounts Payable', type: 'LIABILITY', status: 'Active', selected: true },
    { code: '3001', name: 'Owner\'s Equity', type: 'EQUITY', status: 'Active', selected: true },
    { code: '4001', name: 'Sales Revenue', type: 'REVENUE', status: 'Active', selected: true },
    { code: '5001', name: 'Operating Expenses', type: 'EXPENSE', status: 'Active', selected: true }
  ])

  const [importHistory, setImportHistory] = useState([
    { date: '2024-03-20 14:30', operation: 'Import', fileName: 'accounts_import.xlsx', records: 156, status: 'Success' },
    { date: '2024-03-20 14:25', operation: 'Export', fileName: 'accounts_export.xlsx', records: 1247, status: 'Success' },
    { date: '2024-03-19 16:30', operation: 'Import', fileName: 'new_accounts.csv', records: 89, status: 'Success' },
    { date: '2024-03-19 16:25', operation: 'Export', fileName: 'chart_of_accounts.pdf', records: 1247, status: 'Success' },
    { date: '2024-03-18 14:20', operation: 'Import', fileName: 'bulk_accounts.xlsx', records: 234, status: 'Partial' },
    { date: '2024-03-18 14:15', operation: 'Export', fileName: 'accounts_backup.csv', records: 1247, status: 'Success' }
  ])

  const [templates, setTemplates] = useState([
    { name: 'Manufacturing Standard', industry: 'Manufacturing', size: 'Medium', accounts: 156, description: 'Standard manufacturing chart of accounts' },
    { name: 'IT Services Complete', industry: 'IT Services', size: 'Small', accounts: 89, description: 'Complete IT services chart of accounts' },
    { name: 'Retail Chain Template', industry: 'Retail', size: 'Large', accounts: 234, description: 'Retail chain chart of accounts' },
    { name: 'Healthcare Practice', industry: 'Healthcare', size: 'Small', accounts: 67, description: 'Healthcare practice chart of accounts' },
    { name: 'Financial Services', industry: 'Finance', size: 'Enterprise', accounts: 345, description: 'Financial services chart of accounts' },
    { name: 'Trading Company', industry: 'Trading', size: 'Medium', accounts: 123, description: 'Trading company chart of accounts' },
    { name: 'Restaurant Chain', industry: 'Food Service', size: 'Medium', accounts: 78, description: 'Restaurant chain chart of accounts' },
    { name: 'Construction Company', industry: 'Construction', size: 'Large', accounts: 189, description: 'Construction company chart of accounts' }
  ])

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
      case 'Success':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Success</Badge>
      case 'Partial':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Partial</Badge>
      case 'Failed':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Failed</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getAccountTypeColor = (type: string) => {
    switch (type) {
      case 'ASSET': return 'text-blue-600'
      case 'LIABILITIES': return 'text-red-600'
      case 'EQUITY': return 'text-green-600'
      case 'REVENUE': return 'text-purple-600'
      case 'EXPENSE': return 'text-orange-600'
      default: return 'text-gray-600'
    }
  }

  const handleImport = () => {
    console.log('Importing accounts:', importData)
    setShowImportDialog(false)
  }

  const handleExport = () => {
    console.log('Exporting accounts:', exportData)
    setShowExportDialog(false)
  }

  const handleBulkAction = () => {
    console.log('Performing bulk action:', bulkActions)
    setShowBulkManagement(false)
  }

  const handleTemplateImport = (template: any) => {
    console.log('Importing template:', template)
    setShowTemplates(false)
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
                <Upload className="h-8 w-8 text-indigo-600" />
                Bulk Operations
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                📊 Financial Management &gt; ⚙️ Settings &gt; 📤 Bulk Operations
              </p>
            </div>
            <div className="flex gap-2 items-center">
              <Button variant="outline" onClick={() => setShowTemplates(true)}>
                <FolderOpen className="h-4 w-4 mr-2" />
                Templates
              </Button>
              <Button className="bg-indigo-600 hover:bg-indigo-700 text-white">
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
            </div>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="import">Import Accounts</TabsTrigger>
            <TabsTrigger value="export">Export Accounts</TabsTrigger>
            <TabsTrigger value="management">Bulk Management</TabsTrigger>
            <TabsTrigger value="history">History</TabsTrigger>
          </TabsList>

          {/* Import Tab */}
          <TabsContent value="import" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Upload className="h-5 w-5 text-green-600" />
                  Import Accounts
                </CardTitle>
                <CardDescription>
                  Import accounts from Excel, CSV, or JSON files
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <Label htmlFor="importType">Import Type</Label>
                    <Select value={importData.importType} onValueChange={(value) => setImportData({...importData, importType: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Excel">Excel File</SelectItem>
                        <SelectItem value="CSV">CSV File</SelectItem>
                        <SelectItem value="JSON">JSON File</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                <div>
                    <Label htmlFor="file">File</Label>
                    <div className="flex gap-2">
                        <Input
                        id="file"
                          type="file"
                        accept=".xlsx,.csv,.json"
                        onChange={(e) => setImportData({...importData, file: e.target.files?.[0]})}
                      />
                      <Button variant="outline">
                        <FolderOpen className="h-4 w-4 mr-1" />
                        Browse
                      </Button>
                    </div>
                  </div>
                </div>

                    <div className="space-y-4">
                  <h4 className="font-semibold">Import Options</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="createNew" 
                        checked={importData.createNew}
                        onCheckedChange={(checked) => setImportData({...importData, createNew: checked as boolean})}
                      />
                      <Label htmlFor="createNew">Create new accounts</Label>
                          </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="updateExisting" 
                        checked={importData.updateExisting}
                        onCheckedChange={(checked) => setImportData({...importData, updateExisting: checked as boolean})}
                      />
                      <Label htmlFor="updateExisting">Update existing accounts</Label>
                        </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="skipDuplicates" 
                        checked={importData.skipDuplicates}
                        onCheckedChange={(checked) => setImportData({...importData, skipDuplicates: checked as boolean})}
                      />
                      <Label htmlFor="skipDuplicates">Skip duplicate accounts</Label>
                          </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="validateData" 
                        checked={importData.validateData}
                        onCheckedChange={(checked) => setImportData({...importData, validateData: checked as boolean})}
                      />
                      <Label htmlFor="validateData">Validate data before import</Label>
                    </div>
                  </div>
                    </div>

                <div className="space-y-4">
                  <h4 className="font-semibold">Field Mapping</h4>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-3 px-4 font-semibold">Excel Column</th>
                          <th className="text-left py-3 px-4 font-semibold">Chart of Accounts Field</th>
                          <th className="text-left py-3 px-4 font-semibold">Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-b">
                          <td className="py-3 px-4 font-mono">A (Code)</td>
                          <td className="py-3 px-4">Account Code</td>
                          <td className="py-3 px-4">
                            <Badge className="bg-green-100 text-green-800">Mapped</Badge>
                          </td>
                        </tr>
                        <tr className="border-b">
                          <td className="py-3 px-4 font-mono">B (Name)</td>
                          <td className="py-3 px-4">Account Name</td>
                          <td className="py-3 px-4">
                            <Badge className="bg-green-100 text-green-800">Mapped</Badge>
                          </td>
                        </tr>
                        <tr className="border-b">
                          <td className="py-3 px-4 font-mono">C (Type)</td>
                          <td className="py-3 px-4">Account Type</td>
                          <td className="py-3 px-4">
                            <Badge className="bg-green-100 text-green-800">Mapped</Badge>
                          </td>
                        </tr>
                        <tr className="border-b">
                          <td className="py-3 px-4 font-mono">D (Parent)</td>
                          <td className="py-3 px-4">Parent Account</td>
                          <td className="py-3 px-4">
                            <Badge className="bg-green-100 text-green-800">Mapped</Badge>
                          </td>
                        </tr>
                        <tr className="border-b">
                          <td className="py-3 px-4 font-mono">E (Balance)</td>
                          <td className="py-3 px-4">Opening Balance</td>
                          <td className="py-3 px-4">
                            <Badge className="bg-green-100 text-green-800">Mapped</Badge>
                          </td>
                        </tr>
                        <tr className="border-b">
                          <td className="py-3 px-4 font-mono">F (GST)</td>
                          <td className="py-3 px-4">GST Applicable</td>
                          <td className="py-3 px-4">
                            <Badge className="bg-green-100 text-green-800">Mapped</Badge>
                          </td>
                        </tr>
                        <tr className="border-b">
                          <td className="py-3 px-4 font-mono">G (Rate)</td>
                          <td className="py-3 px-4">GST Rate</td>
                          <td className="py-3 px-4">
                            <Badge className="bg-green-100 text-green-800">Mapped</Badge>
                          </td>
                        </tr>
                        <tr className="border-b">
                          <td className="py-3 px-4 font-mono">H (HSN)</td>
                          <td className="py-3 px-4">HSN Code</td>
                          <td className="py-3 px-4">
                            <Badge className="bg-green-100 text-green-800">Mapped</Badge>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="flex justify-end gap-4 items-center">
              <Button variant="outline">
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Preview Import
                  </Button>
                  <Button onClick={handleImport}>
                    <Upload className="h-4 w-4 mr-2" />
                    Start Import
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Export Tab */}
          <TabsContent value="export" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Download className="h-5 w-5 text-blue-600" />
                  Export Accounts
                </CardTitle>
                <CardDescription>
                  Export accounts to Excel, PDF, CSV, or JSON format
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="exportFormat">Export Format</Label>
                    <Select value={exportData.exportFormat} onValueChange={(value) => setExportData({...exportData, exportFormat: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Excel">Excel (.xlsx)</SelectItem>
                        <SelectItem value="PDF">PDF (.pdf)</SelectItem>
                        <SelectItem value="CSV">CSV (.csv)</SelectItem>
                        <SelectItem value="JSON">JSON (.json)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="accountType">Account Type</Label>
                    <Select value={exportData.accountType} onValueChange={(value) => setExportData({...exportData, accountType: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="All">All Types</SelectItem>
                        <SelectItem value="Assets">Assets</SelectItem>
                        <SelectItem value="Liabilities">Liabilities</SelectItem>
                        <SelectItem value="Equity">Equity</SelectItem>
                        <SelectItem value="Revenue">Revenue</SelectItem>
                        <SelectItem value="Expenses">Expenses</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="accountStatus">Account Status</Label>
                    <Select value={exportData.accountStatus} onValueChange={(value) => setExportData({...exportData, accountStatus: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="All">All Status</SelectItem>
                        <SelectItem value="Active">Active</SelectItem>
                        <SelectItem value="Inactive">Inactive</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="dateRange">Date Range</Label>
                    <Select value={exportData.dateRange} onValueChange={(value) => setExportData({...exportData, dateRange: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="All">All Dates</SelectItem>
                        <SelectItem value="Created">Created Date</SelectItem>
                        <SelectItem value="Modified">Modified Date</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h4 className="font-semibold">Export Options</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="includeHierarchy" 
                        checked={exportData.includeHierarchy}
                        onCheckedChange={(checked) => setExportData({...exportData, includeHierarchy: checked as boolean})}
                      />
                      <Label htmlFor="includeHierarchy">Include account hierarchy</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="includeBalances" 
                        checked={exportData.includeBalances}
                        onCheckedChange={(checked) => setExportData({...exportData, includeBalances: checked as boolean})}
                      />
                      <Label htmlFor="includeBalances">Include opening balances</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="includeGST" 
                        checked={exportData.includeGST}
                        onCheckedChange={(checked) => setExportData({...exportData, includeGST: checked as boolean})}
                      />
                      <Label htmlFor="includeGST">Include GST information</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="includeDescriptions" 
                        checked={exportData.includeDescriptions}
                        onCheckedChange={(checked) => setExportData({...exportData, includeDescriptions: checked as boolean})}
                      />
                      <Label htmlFor="includeDescriptions">Include account descriptions</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="includeTransactions" 
                        checked={exportData.includeTransactions}
                        onCheckedChange={(checked) => setExportData({...exportData, includeTransactions: checked as boolean})}
                      />
                      <Label htmlFor="includeTransactions">Include transaction history</Label>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end gap-4 items-center">
              <Button variant="outline">
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Preview Export
                  </Button>
                  <Button onClick={handleExport}>
                    <Download className="h-4 w-4 mr-2" />
                    Export Now
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Bulk Management Tab */}
          <TabsContent value="management" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5 text-purple-600" />
                  Bulk Account Management
                </CardTitle>
                <CardDescription>
                  Perform bulk operations on selected accounts
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <h4 className="font-semibold">Bulk Actions</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                      <Label htmlFor="selectedAccounts">Select Accounts</Label>
                      <Select value={bulkActions.selectedAccounts.length.toString()} onValueChange={(value) => setBulkActions({...bulkActions, selectedAccounts: []})}>
                    <SelectTrigger>
                          <SelectValue placeholder="All Active Accounts" />
                    </SelectTrigger>
                    <SelectContent>
                          <SelectItem value="all">All Active Accounts</SelectItem>
                          <SelectItem value="selected">Selected Accounts</SelectItem>
                          <SelectItem value="filtered">Filtered Accounts</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                      <Label htmlFor="action">Bulk Action</Label>
                      <Select value={bulkActions.action} onValueChange={(value) => setBulkActions({...bulkActions, action: value})}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select action" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="activate">Activate Selected Accounts</SelectItem>
                          <SelectItem value="deactivate">Deactivate Selected Accounts</SelectItem>
                          <SelectItem value="delete">Delete Selected Accounts</SelectItem>
                          <SelectItem value="updateProperties">Update Account Properties</SelectItem>
                          <SelectItem value="updateGST">Update GST Settings</SelectItem>
                          <SelectItem value="updateParent">Update Parent Account</SelectItem>
                          <SelectItem value="updateType">Update Account Type</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  
                  {bulkActions.action && (
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="newValue">New Value</Label>
                        <Input
                          id="newValue"
                          value={bulkActions.newValue}
                          onChange={(e) => setBulkActions({...bulkActions, newValue: e.target.value})}
                          placeholder="Enter new value"
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label>Update Options</Label>
                        <div className="space-y-2">
                          <div className="flex items-center space-x-2">
                            <Checkbox 
                              id="updateAll" 
                              checked={bulkActions.updateAll}
                              onCheckedChange={(checked) => setBulkActions({...bulkActions, updateAll: checked as boolean})}
                            />
                            <Label htmlFor="updateAll">Update all selected accounts</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                          <Checkbox 
                              id="updateOnlyCurrent" 
                              checked={bulkActions.updateOnlyCurrent}
                              onCheckedChange={(checked) => setBulkActions({...bulkActions, updateOnlyCurrent: checked as boolean})}
                            />
                            <Label htmlFor="updateOnlyCurrent">Update only accounts with current value</Label>
                            </div>
                          <div className="flex items-center space-x-2">
                            <Checkbox 
                              id="updateOnlyEmpty" 
                              checked={bulkActions.updateOnlyEmpty}
                              onCheckedChange={(checked) => setBulkActions({...bulkActions, updateOnlyEmpty: checked as boolean})}
                            />
                            <Label htmlFor="updateOnlyEmpty">Update only accounts without current value</Label>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold">Selected Accounts ({selectedAccounts.filter(a => a.selected).length} accounts selected)</h4>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-3 px-4 font-semibold">
                            <Checkbox 
                              checked={selectedAccounts.every(a => a.selected)}
                              onCheckedChange={(checked) => {
                                setSelectedAccounts(selectedAccounts.map(a => ({...a, selected: checked as boolean})))
                              }}
                            />
                          </th>
                          <th className="text-left py-3 px-4 font-semibold">Account Code</th>
                          <th className="text-left py-3 px-4 font-semibold">Account Name</th>
                          <th className="text-left py-3 px-4 font-semibold">Type</th>
                          <th className="text-left py-3 px-4 font-semibold">Status</th>
                          <th className="text-left py-3 px-4 font-semibold">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {selectedAccounts.map((account, index) => (
                          <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                            <td className="py-3 px-4">
                              <Checkbox 
                                checked={account.selected}
                                onCheckedChange={(checked) => {
                                  setSelectedAccounts(selectedAccounts.map((a, i) => 
                                    i === index ? {...a, selected: checked as boolean} : a
                                  ))
                                }}
                              />
                            </td>
                            <td className="py-3 px-4 font-mono">{account.code}</td>
                            <td className="py-3 px-4">{account.name}</td>
                            <td className="py-3 px-4">
                              <span className={`font-medium ${getAccountTypeColor(account.type)}`}>
                                {account.type}
                              </span>
                            </td>
                            <td className="py-3 px-4">
                              <Badge className="bg-green-100 text-green-800">Active</Badge>
                            </td>
                            <td className="py-3 px-4">
                              <div className="flex gap-2 items-center">
              <Buttonvariant="ghost" size="sm" onClick={handleEditclassNameh4w4}>
                                  <Edit className="h-4 w-4" />
                                </Button>
                                <Button variant="ghost" size="sm" className="text-red-600">
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold">Bulk Operation Summary</h4>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">
                        {selectedAccounts.length}
                      </div>
                      <div className="text-sm text-gray-600">Total Accounts</div>
                    </div>
                    <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">
                        {selectedAccounts.filter(a => a.selected).length}
                      </div>
                      <div className="text-sm text-gray-600">Selected Accounts</div>
                    </div>
                    <div className="text-center p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-purple-600">
                        {selectedAccounts.filter(a => a.selected).length}
                  </div>
                      <div className="text-sm text-gray-600">Accounts to be Updated</div>
                    </div>
                    <div className="text-center p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-orange-600">
                        2-3 min
                      </div>
                      <div className="text-sm text-gray-600">Estimated Time</div>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end gap-4 items-center">
              <Button variant="outline">
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Preview Changes
                  </Button>
                  <Button onClick={handleBulkAction}>
                    <Settings className="h-4 w-4 mr-2" />
                    Start Bulk Update
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* History Tab */}
          <TabsContent value="history" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-gray-500" />
                  Import/Export History
                </CardTitle>
                <CardDescription>
                  View history of all import and export operations
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-semibold">Date/Time</th>
                        <th className="text-left py-3 px-4 font-semibold">Operation</th>
                        <th className="text-left py-3 px-4 font-semibold">File Name</th>
                        <th className="text-left py-3 px-4 font-semibold">Records</th>
                        <th className="text-left py-3 px-4 font-semibold">Status</th>
                        <th className="text-left py-3 px-4 font-semibold">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {importHistory.map((item, index) => (
                        <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                          <td className="py-3 px-4 font-mono text-sm">{item.date}</td>
                          <td className="py-3 px-4">
                            <Badge className={item.operation === 'Import' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'}>
                              {item.operation}
                            </Badge>
                          </td>
                          <td className="py-3 px-4 font-mono">{item.fileName}</td>
                          <td className="py-3 px-4">{item.records}</td>
                          <td className="py-3 px-4">{getStatusBadge(item.status)}</td>
                          <td className="py-3 px-4">
                            <div className="flex gap-2 items-center">
              <Button variant="ghost" size="sm">
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm">
                                <Download className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm" className="text-red-600">
                                <Trash2 className="h-4 w-4" />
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
          </TabsContent>
        </Tabs>

        {/* Templates Dialog */}
        <Dialog open={showTemplates} onOpenChange={setShowTemplates}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <FolderOpen className="h-5 w-5 text-blue-600" />
                Account Templates
              </DialogTitle>
              <DialogDescription>
                Choose from pre-built chart of accounts templates for different industries
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="templateFilter">Template</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="All Templates" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Templates</SelectItem>
                      <SelectItem value="manufacturing">Manufacturing</SelectItem>
                      <SelectItem value="trading">Trading</SelectItem>
                      <SelectItem value="service">Service</SelectItem>
                      <SelectItem value="retail">Retail</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="industryFilter">Industry</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="All Industries" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Industries</SelectItem>
                      <SelectItem value="it">IT</SelectItem>
                      <SelectItem value="healthcare">Healthcare</SelectItem>
                      <SelectItem value="finance">Finance</SelectItem>
                      <SelectItem value="manufacturing">Manufacturing</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="sizeFilter">Size</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="All Sizes" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Sizes</SelectItem>
                      <SelectItem value="small">Small</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="large">Large</SelectItem>
                      <SelectItem value="enterprise">Enterprise</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {templates.map((template, index) => (
                  <Card key={index} className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => handleTemplateImport(template)}>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold text-gray-900 dark:text-white">{template.name}</h3>
                        <Badge variant="outline">{template.size}</Badge>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{template.description}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Building className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-600">{template.industry}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <FileText className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-600">{template.accounts} accounts</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowTemplates(false)}>
                Cancel
              </Button>
              <Button>
                <Upload className="h-4 w-4 mr-2" />
                Import Template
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
  Upload, 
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
  Shield,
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
  Loader2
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

export default function BulkOperations() {
  const [activeTab, setActiveTab] = useState('import')
  const [showImportDialog, setShowImportDialog] = useState(false)
  const [showExportDialog, setShowExportDialog] = useState(false)
  const [showBulkManagement, setShowBulkManagement] = useState(false)
  const [showTemplates, setShowTemplates] = useState(false)

  const [importData, setImportData] = useState({
    importType: 'Excel',
    file: null,
    createNew: true,
    updateExisting: true,
    skipDuplicates: false,
    validateData: true
  })

  const [exportData, setExportData] = useState({
    exportFormat: 'Excel',
    includeHierarchy: true,
    includeBalances: true,
    includeGST: true,
    includeDescriptions: true,
    includeTransactions: false,
    accountType: 'All',
    accountStatus: 'All',
    dateRange: 'All'
  })

  const [bulkActions, setBulkActions] = useState({
    selectedAccounts: [],
    action: '',
    newValue: '',
    updateAll: true,
    updateOnlyCurrent: false,
    updateOnlyEmpty: false,
    validateChanges: true,
    showPreview: true,
    createBackup: true
  })

  const [selectedAccounts, setSelectedAccounts] = useState([
    { code: '1001', name: 'Cash in Hand', type: 'ASSET', status: 'Active', selected: true },
    { code: '1002', name: 'HDFC Bank', type: 'ASSET', status: 'Active', selected: true },
    { code: '1003', name: 'SBI Bank', type: 'ASSET', status: 'Active', selected: true },
    { code: '1010', name: 'Inventory', type: 'ASSET', status: 'Active', selected: true },
    { code: '1020', name: 'Accounts Receivable', type: 'ASSET', status: 'Active', selected: true },
    { code: '2001', name: 'Accounts Payable', type: 'LIABILITY', status: 'Active', selected: true },
    { code: '3001', name: 'Owner\'s Equity', type: 'EQUITY', status: 'Active', selected: true },
    { code: '4001', name: 'Sales Revenue', type: 'REVENUE', status: 'Active', selected: true },
    { code: '5001', name: 'Operating Expenses', type: 'EXPENSE', status: 'Active', selected: true }
  ])

  const [importHistory, setImportHistory] = useState([
    { date: '2024-03-20 14:30', operation: 'Import', fileName: 'accounts_import.xlsx', records: 156, status: 'Success' },
    { date: '2024-03-20 14:25', operation: 'Export', fileName: 'accounts_export.xlsx', records: 1247, status: 'Success' },
    { date: '2024-03-19 16:30', operation: 'Import', fileName: 'new_accounts.csv', records: 89, status: 'Success' },
    { date: '2024-03-19 16:25', operation: 'Export', fileName: 'chart_of_accounts.pdf', records: 1247, status: 'Success' },
    { date: '2024-03-18 14:20', operation: 'Import', fileName: 'bulk_accounts.xlsx', records: 234, status: 'Partial' },
    { date: '2024-03-18 14:15', operation: 'Export', fileName: 'accounts_backup.csv', records: 1247, status: 'Success' }
  ])

  const [templates, setTemplates] = useState([
    { name: 'Manufacturing Standard', industry: 'Manufacturing', size: 'Medium', accounts: 156, description: 'Standard manufacturing chart of accounts' },
    { name: 'IT Services Complete', industry: 'IT Services', size: 'Small', accounts: 89, description: 'Complete IT services chart of accounts' },
    { name: 'Retail Chain Template', industry: 'Retail', size: 'Large', accounts: 234, description: 'Retail chain chart of accounts' },
    { name: 'Healthcare Practice', industry: 'Healthcare', size: 'Small', accounts: 67, description: 'Healthcare practice chart of accounts' },
    { name: 'Financial Services', industry: 'Finance', size: 'Enterprise', accounts: 345, description: 'Financial services chart of accounts' },
    { name: 'Trading Company', industry: 'Trading', size: 'Medium', accounts: 123, description: 'Trading company chart of accounts' },
    { name: 'Restaurant Chain', industry: 'Food Service', size: 'Medium', accounts: 78, description: 'Restaurant chain chart of accounts' },
    { name: 'Construction Company', industry: 'Construction', size: 'Large', accounts: 189, description: 'Construction company chart of accounts' }
  ])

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
      case 'Success':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Success</Badge>
      case 'Partial':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Partial</Badge>
      case 'Failed':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Failed</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getAccountTypeColor = (type: string) => {
    switch (type) {
      case 'ASSET': return 'text-blue-600'
      case 'LIABILITIES': return 'text-red-600'
      case 'EQUITY': return 'text-green-600'
      case 'REVENUE': return 'text-purple-600'
      case 'EXPENSE': return 'text-orange-600'
      default: return 'text-gray-600'
    }
  }

  const handleImport = () => {
    console.log('Importing accounts:', importData)
    setShowImportDialog(false)
  }

  const handleExport = () => {
    console.log('Exporting accounts:', exportData)
    setShowExportDialog(false)
  }

  const handleBulkAction = () => {
    console.log('Performing bulk action:', bulkActions)
    setShowBulkManagement(false)
  }

  const handleTemplateImport = (template: any) => {
    console.log('Importing template:', template)
    setShowTemplates(false)
  }

  
  const handleTrash2classNameh4w4 = () => {
    console.log('<Trash2 className="h-4 w-4" /> clicked');
    // TODO: Implement <Trash2 className="h-4 w-4" /> functionality
  };
return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                <Upload className="h-8 w-8 text-indigo-600" />
                Bulk Operations
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                📊 Financial Management &gt; ⚙️ Settings &gt; 📤 Bulk Operations
              </p>
            </div>
            <div className="flex gap-2 items-center">
              <Button variant="outline" onClick={() => setShowTemplates(true)}>
                <FolderOpen className="h-4 w-4 mr-2" />
                Templates
              </Button>
              <Button className="bg-indigo-600 hover:bg-indigo-700 text-white">
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
            </div>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="import">Import Accounts</TabsTrigger>
            <TabsTrigger value="export">Export Accounts</TabsTrigger>
            <TabsTrigger value="management">Bulk Management</TabsTrigger>
            <TabsTrigger value="history">History</TabsTrigger>
          </TabsList>

          {/* Import Tab */}
          <TabsContent value="import" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Upload className="h-5 w-5 text-green-600" />
                  Import Accounts
                </CardTitle>
                <CardDescription>
                  Import accounts from Excel, CSV, or JSON files
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <Label htmlFor="importType">Import Type</Label>
                    <Select value={importData.importType} onValueChange={(value) => setImportData({...importData, importType: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Excel">Excel File</SelectItem>
                        <SelectItem value="CSV">CSV File</SelectItem>
                        <SelectItem value="JSON">JSON File</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                <div>
                    <Label htmlFor="file">File</Label>
                    <div className="flex gap-2">
                        <Input
                        id="file"
                          type="file"
                        accept=".xlsx,.csv,.json"
                        onChange={(e) => setImportData({...importData, file: e.target.files?.[0]})}
                      />
                      <Button variant="outline">
                        <FolderOpen className="h-4 w-4 mr-1" />
                        Browse
                      </Button>
                    </div>
                  </div>
                </div>

                    <div className="space-y-4">
                  <h4 className="font-semibold">Import Options</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="createNew" 
                        checked={importData.createNew}
                        onCheckedChange={(checked) => setImportData({...importData, createNew: checked as boolean})}
                      />
                      <Label htmlFor="createNew">Create new accounts</Label>
                          </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="updateExisting" 
                        checked={importData.updateExisting}
                        onCheckedChange={(checked) => setImportData({...importData, updateExisting: checked as boolean})}
                      />
                      <Label htmlFor="updateExisting">Update existing accounts</Label>
                        </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="skipDuplicates" 
                        checked={importData.skipDuplicates}
                        onCheckedChange={(checked) => setImportData({...importData, skipDuplicates: checked as boolean})}
                      />
                      <Label htmlFor="skipDuplicates">Skip duplicate accounts</Label>
                          </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="validateData" 
                        checked={importData.validateData}
                        onCheckedChange={(checked) => setImportData({...importData, validateData: checked as boolean})}
                      />
                      <Label htmlFor="validateData">Validate data before import</Label>
                    </div>
                  </div>
                    </div>

                <div className="space-y-4">
                  <h4 className="font-semibold">Field Mapping</h4>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-3 px-4 font-semibold">Excel Column</th>
                          <th className="text-left py-3 px-4 font-semibold">Chart of Accounts Field</th>
                          <th className="text-left py-3 px-4 font-semibold">Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-b">
                          <td className="py-3 px-4 font-mono">A (Code)</td>
                          <td className="py-3 px-4">Account Code</td>
                          <td className="py-3 px-4">
                            <Badge className="bg-green-100 text-green-800">Mapped</Badge>
                          </td>
                        </tr>
                        <tr className="border-b">
                          <td className="py-3 px-4 font-mono">B (Name)</td>
                          <td className="py-3 px-4">Account Name</td>
                          <td className="py-3 px-4">
                            <Badge className="bg-green-100 text-green-800">Mapped</Badge>
                          </td>
                        </tr>
                        <tr className="border-b">
                          <td className="py-3 px-4 font-mono">C (Type)</td>
                          <td className="py-3 px-4">Account Type</td>
                          <td className="py-3 px-4">
                            <Badge className="bg-green-100 text-green-800">Mapped</Badge>
                          </td>
                        </tr>
                        <tr className="border-b">
                          <td className="py-3 px-4 font-mono">D (Parent)</td>
                          <td className="py-3 px-4">Parent Account</td>
                          <td className="py-3 px-4">
                            <Badge className="bg-green-100 text-green-800">Mapped</Badge>
                          </td>
                        </tr>
                        <tr className="border-b">
                          <td className="py-3 px-4 font-mono">E (Balance)</td>
                          <td className="py-3 px-4">Opening Balance</td>
                          <td className="py-3 px-4">
                            <Badge className="bg-green-100 text-green-800">Mapped</Badge>
                          </td>
                        </tr>
                        <tr className="border-b">
                          <td className="py-3 px-4 font-mono">F (GST)</td>
                          <td className="py-3 px-4">GST Applicable</td>
                          <td className="py-3 px-4">
                            <Badge className="bg-green-100 text-green-800">Mapped</Badge>
                          </td>
                        </tr>
                        <tr className="border-b">
                          <td className="py-3 px-4 font-mono">G (Rate)</td>
                          <td className="py-3 px-4">GST Rate</td>
                          <td className="py-3 px-4">
                            <Badge className="bg-green-100 text-green-800">Mapped</Badge>
                          </td>
                        </tr>
                        <tr className="border-b">
                          <td className="py-3 px-4 font-mono">H (HSN)</td>
                          <td className="py-3 px-4">HSN Code</td>
                          <td className="py-3 px-4">
                            <Badge className="bg-green-100 text-green-800">Mapped</Badge>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="flex justify-end gap-4 items-center">
              <Button variant="outline">
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Preview Import
                  </Button>
                  <Button onClick={handleImport}>
                    <Upload className="h-4 w-4 mr-2" />
                    Start Import
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Export Tab */}
          <TabsContent value="export" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Download className="h-5 w-5 text-blue-600" />
                  Export Accounts
                </CardTitle>
                <CardDescription>
                  Export accounts to Excel, PDF, CSV, or JSON format
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="exportFormat">Export Format</Label>
                    <Select value={exportData.exportFormat} onValueChange={(value) => setExportData({...exportData, exportFormat: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Excel">Excel (.xlsx)</SelectItem>
                        <SelectItem value="PDF">PDF (.pdf)</SelectItem>
                        <SelectItem value="CSV">CSV (.csv)</SelectItem>
                        <SelectItem value="JSON">JSON (.json)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="accountType">Account Type</Label>
                    <Select value={exportData.accountType} onValueChange={(value) => setExportData({...exportData, accountType: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="All">All Types</SelectItem>
                        <SelectItem value="Assets">Assets</SelectItem>
                        <SelectItem value="Liabilities">Liabilities</SelectItem>
                        <SelectItem value="Equity">Equity</SelectItem>
                        <SelectItem value="Revenue">Revenue</SelectItem>
                        <SelectItem value="Expenses">Expenses</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="accountStatus">Account Status</Label>
                    <Select value={exportData.accountStatus} onValueChange={(value) => setExportData({...exportData, accountStatus: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="All">All Status</SelectItem>
                        <SelectItem value="Active">Active</SelectItem>
                        <SelectItem value="Inactive">Inactive</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="dateRange">Date Range</Label>
                    <Select value={exportData.dateRange} onValueChange={(value) => setExportData({...exportData, dateRange: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="All">All Dates</SelectItem>
                        <SelectItem value="Created">Created Date</SelectItem>
                        <SelectItem value="Modified">Modified Date</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h4 className="font-semibold">Export Options</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="includeHierarchy" 
                        checked={exportData.includeHierarchy}
                        onCheckedChange={(checked) => setExportData({...exportData, includeHierarchy: checked as boolean})}
                      />
                      <Label htmlFor="includeHierarchy">Include account hierarchy</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="includeBalances" 
                        checked={exportData.includeBalances}
                        onCheckedChange={(checked) => setExportData({...exportData, includeBalances: checked as boolean})}
                      />
                      <Label htmlFor="includeBalances">Include opening balances</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="includeGST" 
                        checked={exportData.includeGST}
                        onCheckedChange={(checked) => setExportData({...exportData, includeGST: checked as boolean})}
                      />
                      <Label htmlFor="includeGST">Include GST information</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="includeDescriptions" 
                        checked={exportData.includeDescriptions}
                        onCheckedChange={(checked) => setExportData({...exportData, includeDescriptions: checked as boolean})}
                      />
                      <Label htmlFor="includeDescriptions">Include account descriptions</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="includeTransactions" 
                        checked={exportData.includeTransactions}
                        onCheckedChange={(checked) => setExportData({...exportData, includeTransactions: checked as boolean})}
                      />
                      <Label htmlFor="includeTransactions">Include transaction history</Label>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end gap-4 items-center">
              <Button variant="outline">
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Preview Export
                  </Button>
                  <Button onClick={handleExport}>
                    <Download className="h-4 w-4 mr-2" />
                    Export Now
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Bulk Management Tab */}
          <TabsContent value="management" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5 text-purple-600" />
                  Bulk Account Management
                </CardTitle>
                <CardDescription>
                  Perform bulk operations on selected accounts
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <h4 className="font-semibold">Bulk Actions</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                      <Label htmlFor="selectedAccounts">Select Accounts</Label>
                      <Select value={bulkActions.selectedAccounts.length.toString()} onValueChange={(value) => setBulkActions({...bulkActions, selectedAccounts: []})}>
                    <SelectTrigger>
                          <SelectValue placeholder="All Active Accounts" />
                    </SelectTrigger>
                    <SelectContent>
                          <SelectItem value="all">All Active Accounts</SelectItem>
                          <SelectItem value="selected">Selected Accounts</SelectItem>
                          <SelectItem value="filtered">Filtered Accounts</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                      <Label htmlFor="action">Bulk Action</Label>
                      <Select value={bulkActions.action} onValueChange={(value) => setBulkActions({...bulkActions, action: value})}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select action" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="activate">Activate Selected Accounts</SelectItem>
                          <SelectItem value="deactivate">Deactivate Selected Accounts</SelectItem>
                          <SelectItem value="delete">Delete Selected Accounts</SelectItem>
                          <SelectItem value="updateProperties">Update Account Properties</SelectItem>
                          <SelectItem value="updateGST">Update GST Settings</SelectItem>
                          <SelectItem value="updateParent">Update Parent Account</SelectItem>
                          <SelectItem value="updateType">Update Account Type</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  
                  {bulkActions.action && (
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="newValue">New Value</Label>
                        <Input
                          id="newValue"
                          value={bulkActions.newValue}
                          onChange={(e) => setBulkActions({...bulkActions, newValue: e.target.value})}
                          placeholder="Enter new value"
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label>Update Options</Label>
                        <div className="space-y-2">
                          <div className="flex items-center space-x-2">
                            <Checkbox 
                              id="updateAll" 
                              checked={bulkActions.updateAll}
                              onCheckedChange={(checked) => setBulkActions({...bulkActions, updateAll: checked as boolean})}
                            />
                            <Label htmlFor="updateAll">Update all selected accounts</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                          <Checkbox 
                              id="updateOnlyCurrent" 
                              checked={bulkActions.updateOnlyCurrent}
                              onCheckedChange={(checked) => setBulkActions({...bulkActions, updateOnlyCurrent: checked as boolean})}
                            />
                            <Label htmlFor="updateOnlyCurrent">Update only accounts with current value</Label>
                            </div>
                          <div className="flex items-center space-x-2">
                            <Checkbox 
                              id="updateOnlyEmpty" 
                              checked={bulkActions.updateOnlyEmpty}
                              onCheckedChange={(checked) => setBulkActions({...bulkActions, updateOnlyEmpty: checked as boolean})}
                            />
                            <Label htmlFor="updateOnlyEmpty">Update only accounts without current value</Label>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold">Selected Accounts ({selectedAccounts.filter(a => a.selected).length} accounts selected)</h4>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-3 px-4 font-semibold">
                            <Checkbox 
                              checked={selectedAccounts.every(a => a.selected)}
                              onCheckedChange={(checked) => {
                                setSelectedAccounts(selectedAccounts.map(a => ({...a, selected: checked as boolean})))
                              }}
                            />
                          </th>
                          <th className="text-left py-3 px-4 font-semibold">Account Code</th>
                          <th className="text-left py-3 px-4 font-semibold">Account Name</th>
                          <th className="text-left py-3 px-4 font-semibold">Type</th>
                          <th className="text-left py-3 px-4 font-semibold">Status</th>
                          <th className="text-left py-3 px-4 font-semibold">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {selectedAccounts.map((account, index) => (
                          <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                            <td className="py-3 px-4">
                              <Checkbox 
                                checked={account.selected}
                                onCheckedChange={(checked) => {
                                  setSelectedAccounts(selectedAccounts.map((a, i) => 
                                    i === index ? {...a, selected: checked as boolean} : a
                                  ))
                                }}
                              />
                            </td>
                            <td className="py-3 px-4 font-mono">{account.code}</td>
                            <td className="py-3 px-4">{account.name}</td>
                            <td className="py-3 px-4">
                              <span className={`font-medium ${getAccountTypeColor(account.type)}`}>
                                {account.type}
                              </span>
                            </td>
                            <td className="py-3 px-4">
                              <Badge className="bg-green-100 text-green-800">Active</Badge>
                            </td>
                            <td className="py-3 px-4">
                              <div className="flex gap-2 items-center">
              <Button variant="ghost" size="sm">
                                  <Edit className="h-4 w-4" />
                                </Button>
                                <Buttonvariant="ghost" size="sm" className="text-red-600" onClick={handleTrash2classNameh4w4}>
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold">Bulk Operation Summary</h4>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">
                        {selectedAccounts.length}
                      </div>
                      <div className="text-sm text-gray-600">Total Accounts</div>
                    </div>
                    <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">
                        {selectedAccounts.filter(a => a.selected).length}
                      </div>
                      <div className="text-sm text-gray-600">Selected Accounts</div>
                    </div>
                    <div className="text-center p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-purple-600">
                        {selectedAccounts.filter(a => a.selected).length}
                  </div>
                      <div className="text-sm text-gray-600">Accounts to be Updated</div>
                    </div>
                    <div className="text-center p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-orange-600">
                        2-3 min
                      </div>
                      <div className="text-sm text-gray-600">Estimated Time</div>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end gap-4 items-center">
              <Button variant="outline">
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Preview Changes
                  </Button>
                  <Button onClick={handleBulkAction}>
                    <Settings className="h-4 w-4 mr-2" />
                    Start Bulk Update
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* History Tab */}
          <TabsContent value="history" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-gray-500" />
                  Import/Export History
                </CardTitle>
                <CardDescription>
                  View history of all import and export operations
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-semibold">Date/Time</th>
                        <th className="text-left py-3 px-4 font-semibold">Operation</th>
                        <th className="text-left py-3 px-4 font-semibold">File Name</th>
                        <th className="text-left py-3 px-4 font-semibold">Records</th>
                        <th className="text-left py-3 px-4 font-semibold">Status</th>
                        <th className="text-left py-3 px-4 font-semibold">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {importHistory.map((item, index) => (
                        <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                          <td className="py-3 px-4 font-mono text-sm">{item.date}</td>
                          <td className="py-3 px-4">
                            <Badge className={item.operation === 'Import' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'}>
                              {item.operation}
                            </Badge>
                          </td>
                          <td className="py-3 px-4 font-mono">{item.fileName}</td>
                          <td className="py-3 px-4">{item.records}</td>
                          <td className="py-3 px-4">{getStatusBadge(item.status)}</td>
                          <td className="py-3 px-4">
                            <div className="flex gap-2 items-center">
              <Button variant="ghost" size="sm">
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm">
                                <Download className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm" className="text-red-600">
                                <Trash2 className="h-4 w-4" />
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
          </TabsContent>
        </Tabs>

        {/* Templates Dialog */}
        <Dialog open={showTemplates} onOpenChange={setShowTemplates}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <FolderOpen className="h-5 w-5 text-blue-600" />
                Account Templates
              </DialogTitle>
              <DialogDescription>
                Choose from pre-built chart of accounts templates for different industries
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="templateFilter">Template</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="All Templates" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Templates</SelectItem>
                      <SelectItem value="manufacturing">Manufacturing</SelectItem>
                      <SelectItem value="trading">Trading</SelectItem>
                      <SelectItem value="service">Service</SelectItem>
                      <SelectItem value="retail">Retail</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="industryFilter">Industry</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="All Industries" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Industries</SelectItem>
                      <SelectItem value="it">IT</SelectItem>
                      <SelectItem value="healthcare">Healthcare</SelectItem>
                      <SelectItem value="finance">Finance</SelectItem>
                      <SelectItem value="manufacturing">Manufacturing</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="sizeFilter">Size</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="All Sizes" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Sizes</SelectItem>
                      <SelectItem value="small">Small</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="large">Large</SelectItem>
                      <SelectItem value="enterprise">Enterprise</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {templates.map((template, index) => (
                  <Card key={index} className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => handleTemplateImport(template)}>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold text-gray-900 dark:text-white">{template.name}</h3>
                        <Badge variant="outline">{template.size}</Badge>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{template.description}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Building className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-600">{template.industry}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <FileText className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-600">{template.accounts} accounts</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowTemplates(false)}>
                Cancel
              </Button>
              <Button>
                <Upload className="h-4 w-4 mr-2" />
                Import Template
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

                <div className="space-y-4">
                  <h4 className="font-semibold">Bulk Operation Summary</h4>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">
                        {selectedAccounts.length}
                      </div>
                      <div className="text-sm text-gray-600">Total Accounts</div>
                    </div>
                    <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">
                        {selectedAccounts.filter(a => a.selected).length}
                      </div>
                      <div className="text-sm text-gray-600">Selected Accounts</div>
                    </div>
                    <div className="text-center p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-purple-600">
                        {selectedAccounts.filter(a => a.selected).length}
                  </div>
                      <div className="text-sm text-gray-600">Accounts to be Updated</div>
                    </div>
                    <div className="text-center p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-orange-600">
                        2-3 min
                      </div>
                      <div className="text-sm text-gray-600">Estimated Time</div>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end gap-4 items-center">
              'use client'

import { useState } from 'react'
import { 
  Upload, 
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
  Shield,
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
  Loader2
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

export default function BulkOperations() {
  const [activeTab, setActiveTab] = useState('import')
  const [showImportDialog, setShowImportDialog] = useState(false)
  const [showExportDialog, setShowExportDialog] = useState(false)
  const [showBulkManagement, setShowBulkManagement] = useState(false)
  const [showTemplates, setShowTemplates] = useState(false)

  const [importData, setImportData] = useState({
    importType: 'Excel',
    file: null,
    createNew: true,
    updateExisting: true,
    skipDuplicates: false,
    validateData: true
  })

  const [exportData, setExportData] = useState({
    exportFormat: 'Excel',
    includeHierarchy: true,
    includeBalances: true,
    includeGST: true,
    includeDescriptions: true,
    includeTransactions: false,
    accountType: 'All',
    accountStatus: 'All',
    dateRange: 'All'
  })

  const [bulkActions, setBulkActions] = useState({
    selectedAccounts: [],
    action: '',
    newValue: '',
    updateAll: true,
    updateOnlyCurrent: false,
    updateOnlyEmpty: false,
    validateChanges: true,
    showPreview: true,
    createBackup: true
  })

  const [selectedAccounts, setSelectedAccounts] = useState([
    { code: '1001', name: 'Cash in Hand', type: 'ASSET', status: 'Active', selected: true },
    { code: '1002', name: 'HDFC Bank', type: 'ASSET', status: 'Active', selected: true },
    { code: '1003', name: 'SBI Bank', type: 'ASSET', status: 'Active', selected: true },
    { code: '1010', name: 'Inventory', type: 'ASSET', status: 'Active', selected: true },
    { code: '1020', name: 'Accounts Receivable', type: 'ASSET', status: 'Active', selected: true },
    { code: '2001', name: 'Accounts Payable', type: 'LIABILITY', status: 'Active', selected: true },
    { code: '3001', name: 'Owner\'s Equity', type: 'EQUITY', status: 'Active', selected: true },
    { code: '4001', name: 'Sales Revenue', type: 'REVENUE', status: 'Active', selected: true },
    { code: '5001', name: 'Operating Expenses', type: 'EXPENSE', status: 'Active', selected: true }
  ])

  const [importHistory, setImportHistory] = useState([
    { date: '2024-03-20 14:30', operation: 'Import', fileName: 'accounts_import.xlsx', records: 156, status: 'Success' },
    { date: '2024-03-20 14:25', operation: 'Export', fileName: 'accounts_export.xlsx', records: 1247, status: 'Success' },
    { date: '2024-03-19 16:30', operation: 'Import', fileName: 'new_accounts.csv', records: 89, status: 'Success' },
    { date: '2024-03-19 16:25', operation: 'Export', fileName: 'chart_of_accounts.pdf', records: 1247, status: 'Success' },
    { date: '2024-03-18 14:20', operation: 'Import', fileName: 'bulk_accounts.xlsx', records: 234, status: 'Partial' },
    { date: '2024-03-18 14:15', operation: 'Export', fileName: 'accounts_backup.csv', records: 1247, status: 'Success' }
  ])

  const [templates, setTemplates] = useState([
    { name: 'Manufacturing Standard', industry: 'Manufacturing', size: 'Medium', accounts: 156, description: 'Standard manufacturing chart of accounts' },
    { name: 'IT Services Complete', industry: 'IT Services', size: 'Small', accounts: 89, description: 'Complete IT services chart of accounts' },
    { name: 'Retail Chain Template', industry: 'Retail', size: 'Large', accounts: 234, description: 'Retail chain chart of accounts' },
    { name: 'Healthcare Practice', industry: 'Healthcare', size: 'Small', accounts: 67, description: 'Healthcare practice chart of accounts' },
    { name: 'Financial Services', industry: 'Finance', size: 'Enterprise', accounts: 345, description: 'Financial services chart of accounts' },
    { name: 'Trading Company', industry: 'Trading', size: 'Medium', accounts: 123, description: 'Trading company chart of accounts' },
    { name: 'Restaurant Chain', industry: 'Food Service', size: 'Medium', accounts: 78, description: 'Restaurant chain chart of accounts' },
    { name: 'Construction Company', industry: 'Construction', size: 'Large', accounts: 189, description: 'Construction company chart of accounts' }
  ])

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
      case 'Success':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Success</Badge>
      case 'Partial':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Partial</Badge>
      case 'Failed':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Failed</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getAccountTypeColor = (type: string) => {
    switch (type) {
      case 'ASSET': return 'text-blue-600'
      case 'LIABILITIES': return 'text-red-600'
      case 'EQUITY': return 'text-green-600'
      case 'REVENUE': return 'text-purple-600'
      case 'EXPENSE': return 'text-orange-600'
      default: return 'text-gray-600'
    }
  }

  const handleImport = () => {
    console.log('Importing accounts:', importData)
    setShowImportDialog(false)
  }

  const handleExport = () => {
    console.log('Exporting accounts:', exportData)
    setShowExportDialog(false)
  }

  const handleBulkAction = () => {
    console.log('Performing bulk action:', bulkActions)
    setShowBulkManagement(false)
  }

  const handleTemplateImport = (template: any) => {
    console.log('Importing template:', template)
    setShowTemplates(false)
  }

  
  const handleRefreshCwclassNameh4w4mr2PreviewChanges = () => {
    console.log('<RefreshCw className="h-4 w-4 mr-2" />
                    Preview Changes clicked');
    // TODO: Implement <RefreshCw className="h-4 w-4 mr-2" />
                    Preview Changes functionality
  };
return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                <Upload className="h-8 w-8 text-indigo-600" />
                Bulk Operations
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                📊 Financial Management &gt; ⚙️ Settings &gt; 📤 Bulk Operations
              </p>
            </div>
            <div className="flex gap-2 items-center">
              <Button variant="outline" onClick={() => setShowTemplates(true)}>
                <FolderOpen className="h-4 w-4 mr-2" />
                Templates
              </Button>
              <Button className="bg-indigo-600 hover:bg-indigo-700 text-white">
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
            </div>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="import">Import Accounts</TabsTrigger>
            <TabsTrigger value="export">Export Accounts</TabsTrigger>
            <TabsTrigger value="management">Bulk Management</TabsTrigger>
            <TabsTrigger value="history">History</TabsTrigger>
          </TabsList>

          {/* Import Tab */}
          <TabsContent value="import" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Upload className="h-5 w-5 text-green-600" />
                  Import Accounts
                </CardTitle>
                <CardDescription>
                  Import accounts from Excel, CSV, or JSON files
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <Label htmlFor="importType">Import Type</Label>
                    <Select value={importData.importType} onValueChange={(value) => setImportData({...importData, importType: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Excel">Excel File</SelectItem>
                        <SelectItem value="CSV">CSV File</SelectItem>
                        <SelectItem value="JSON">JSON File</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                <div>
                    <Label htmlFor="file">File</Label>
                    <div className="flex gap-2">
                        <Input
                        id="file"
                          type="file"
                        accept=".xlsx,.csv,.json"
                        onChange={(e) => setImportData({...importData, file: e.target.files?.[0]})}
                      />
                      <Button variant="outline">
                        <FolderOpen className="h-4 w-4 mr-1" />
                        Browse
                      </Button>
                    </div>
                  </div>
                </div>

                    <div className="space-y-4">
                  <h4 className="font-semibold">Import Options</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="createNew" 
                        checked={importData.createNew}
                        onCheckedChange={(checked) => setImportData({...importData, createNew: checked as boolean})}
                      />
                      <Label htmlFor="createNew">Create new accounts</Label>
                          </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="updateExisting" 
                        checked={importData.updateExisting}
                        onCheckedChange={(checked) => setImportData({...importData, updateExisting: checked as boolean})}
                      />
                      <Label htmlFor="updateExisting">Update existing accounts</Label>
                        </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="skipDuplicates" 
                        checked={importData.skipDuplicates}
                        onCheckedChange={(checked) => setImportData({...importData, skipDuplicates: checked as boolean})}
                      />
                      <Label htmlFor="skipDuplicates">Skip duplicate accounts</Label>
                          </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="validateData" 
                        checked={importData.validateData}
                        onCheckedChange={(checked) => setImportData({...importData, validateData: checked as boolean})}
                      />
                      <Label htmlFor="validateData">Validate data before import</Label>
                    </div>
                  </div>
                    </div>

                <div className="space-y-4">
                  <h4 className="font-semibold">Field Mapping</h4>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-3 px-4 font-semibold">Excel Column</th>
                          <th className="text-left py-3 px-4 font-semibold">Chart of Accounts Field</th>
                          <th className="text-left py-3 px-4 font-semibold">Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-b">
                          <td className="py-3 px-4 font-mono">A (Code)</td>
                          <td className="py-3 px-4">Account Code</td>
                          <td className="py-3 px-4">
                            <Badge className="bg-green-100 text-green-800">Mapped</Badge>
                          </td>
                        </tr>
                        <tr className="border-b">
                          <td className="py-3 px-4 font-mono">B (Name)</td>
                          <td className="py-3 px-4">Account Name</td>
                          <td className="py-3 px-4">
                            <Badge className="bg-green-100 text-green-800">Mapped</Badge>
                          </td>
                        </tr>
                        <tr className="border-b">
                          <td className="py-3 px-4 font-mono">C (Type)</td>
                          <td className="py-3 px-4">Account Type</td>
                          <td className="py-3 px-4">
                            <Badge className="bg-green-100 text-green-800">Mapped</Badge>
                          </td>
                        </tr>
                        <tr className="border-b">
                          <td className="py-3 px-4 font-mono">D (Parent)</td>
                          <td className="py-3 px-4">Parent Account</td>
                          <td className="py-3 px-4">
                            <Badge className="bg-green-100 text-green-800">Mapped</Badge>
                          </td>
                        </tr>
                        <tr className="border-b">
                          <td className="py-3 px-4 font-mono">E (Balance)</td>
                          <td className="py-3 px-4">Opening Balance</td>
                          <td className="py-3 px-4">
                            <Badge className="bg-green-100 text-green-800">Mapped</Badge>
                          </td>
                        </tr>
                        <tr className="border-b">
                          <td className="py-3 px-4 font-mono">F (GST)</td>
                          <td className="py-3 px-4">GST Applicable</td>
                          <td className="py-3 px-4">
                            <Badge className="bg-green-100 text-green-800">Mapped</Badge>
                          </td>
                        </tr>
                        <tr className="border-b">
                          <td className="py-3 px-4 font-mono">G (Rate)</td>
                          <td className="py-3 px-4">GST Rate</td>
                          <td className="py-3 px-4">
                            <Badge className="bg-green-100 text-green-800">Mapped</Badge>
                          </td>
                        </tr>
                        <tr className="border-b">
                          <td className="py-3 px-4 font-mono">H (HSN)</td>
                          <td className="py-3 px-4">HSN Code</td>
                          <td className="py-3 px-4">
                            <Badge className="bg-green-100 text-green-800">Mapped</Badge>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="flex justify-end gap-4 items-center">
              <Button variant="outline">
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Preview Import
                  </Button>
                  <Button onClick={handleImport}>
                    <Upload className="h-4 w-4 mr-2" />
                    Start Import
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Export Tab */}
          <TabsContent value="export" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Download className="h-5 w-5 text-blue-600" />
                  Export Accounts
                </CardTitle>
                <CardDescription>
                  Export accounts to Excel, PDF, CSV, or JSON format
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="exportFormat">Export Format</Label>
                    <Select value={exportData.exportFormat} onValueChange={(value) => setExportData({...exportData, exportFormat: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Excel">Excel (.xlsx)</SelectItem>
                        <SelectItem value="PDF">PDF (.pdf)</SelectItem>
                        <SelectItem value="CSV">CSV (.csv)</SelectItem>
                        <SelectItem value="JSON">JSON (.json)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="accountType">Account Type</Label>
                    <Select value={exportData.accountType} onValueChange={(value) => setExportData({...exportData, accountType: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="All">All Types</SelectItem>
                        <SelectItem value="Assets">Assets</SelectItem>
                        <SelectItem value="Liabilities">Liabilities</SelectItem>
                        <SelectItem value="Equity">Equity</SelectItem>
                        <SelectItem value="Revenue">Revenue</SelectItem>
                        <SelectItem value="Expenses">Expenses</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="accountStatus">Account Status</Label>
                    <Select value={exportData.accountStatus} onValueChange={(value) => setExportData({...exportData, accountStatus: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="All">All Status</SelectItem>
                        <SelectItem value="Active">Active</SelectItem>
                        <SelectItem value="Inactive">Inactive</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="dateRange">Date Range</Label>
                    <Select value={exportData.dateRange} onValueChange={(value) => setExportData({...exportData, dateRange: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="All">All Dates</SelectItem>
                        <SelectItem value="Created">Created Date</SelectItem>
                        <SelectItem value="Modified">Modified Date</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h4 className="font-semibold">Export Options</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="includeHierarchy" 
                        checked={exportData.includeHierarchy}
                        onCheckedChange={(checked) => setExportData({...exportData, includeHierarchy: checked as boolean})}
                      />
                      <Label htmlFor="includeHierarchy">Include account hierarchy</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="includeBalances" 
                        checked={exportData.includeBalances}
                        onCheckedChange={(checked) => setExportData({...exportData, includeBalances: checked as boolean})}
                      />
                      <Label htmlFor="includeBalances">Include opening balances</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="includeGST" 
                        checked={exportData.includeGST}
                        onCheckedChange={(checked) => setExportData({...exportData, includeGST: checked as boolean})}
                      />
                      <Label htmlFor="includeGST">Include GST information</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="includeDescriptions" 
                        checked={exportData.includeDescriptions}
                        onCheckedChange={(checked) => setExportData({...exportData, includeDescriptions: checked as boolean})}
                      />
                      <Label htmlFor="includeDescriptions">Include account descriptions</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="includeTransactions" 
                        checked={exportData.includeTransactions}
                        onCheckedChange={(checked) => setExportData({...exportData, includeTransactions: checked as boolean})}
                      />
                      <Label htmlFor="includeTransactions">Include transaction history</Label>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end gap-4 items-center">
              <Button variant="outline">
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Preview Export
                  </Button>
                  <Button onClick={handleExport}>
                    <Download className="h-4 w-4 mr-2" />
                    Export Now
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Bulk Management Tab */}
          <TabsContent value="management" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5 text-purple-600" />
                  Bulk Account Management
                </CardTitle>
                <CardDescription>
                  Perform bulk operations on selected accounts
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <h4 className="font-semibold">Bulk Actions</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                      <Label htmlFor="selectedAccounts">Select Accounts</Label>
                      <Select value={bulkActions.selectedAccounts.length.toString()} onValueChange={(value) => setBulkActions({...bulkActions, selectedAccounts: []})}>
                    <SelectTrigger>
                          <SelectValue placeholder="All Active Accounts" />
                    </SelectTrigger>
                    <SelectContent>
                          <SelectItem value="all">All Active Accounts</SelectItem>
                          <SelectItem value="selected">Selected Accounts</SelectItem>
                          <SelectItem value="filtered">Filtered Accounts</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                      <Label htmlFor="action">Bulk Action</Label>
                      <Select value={bulkActions.action} onValueChange={(value) => setBulkActions({...bulkActions, action: value})}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select action" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="activate">Activate Selected Accounts</SelectItem>
                          <SelectItem value="deactivate">Deactivate Selected Accounts</SelectItem>
                          <SelectItem value="delete">Delete Selected Accounts</SelectItem>
                          <SelectItem value="updateProperties">Update Account Properties</SelectItem>
                          <SelectItem value="updateGST">Update GST Settings</SelectItem>
                          <SelectItem value="updateParent">Update Parent Account</SelectItem>
                          <SelectItem value="updateType">Update Account Type</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  
                  {bulkActions.action && (
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="newValue">New Value</Label>
                        <Input
                          id="newValue"
                          value={bulkActions.newValue}
                          onChange={(e) => setBulkActions({...bulkActions, newValue: e.target.value})}
                          placeholder="Enter new value"
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label>Update Options</Label>
                        <div className="space-y-2">
                          <div className="flex items-center space-x-2">
                            <Checkbox 
                              id="updateAll" 
                              checked={bulkActions.updateAll}
                              onCheckedChange={(checked) => setBulkActions({...bulkActions, updateAll: checked as boolean})}
                            />
                            <Label htmlFor="updateAll">Update all selected accounts</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                          <Checkbox 
                              id="updateOnlyCurrent" 
                              checked={bulkActions.updateOnlyCurrent}
                              onCheckedChange={(checked) => setBulkActions({...bulkActions, updateOnlyCurrent: checked as boolean})}
                            />
                            <Label htmlFor="updateOnlyCurrent">Update only accounts with current value</Label>
                            </div>
                          <div className="flex items-center space-x-2">
                            <Checkbox 
                              id="updateOnlyEmpty" 
                              checked={bulkActions.updateOnlyEmpty}
                              onCheckedChange={(checked) => setBulkActions({...bulkActions, updateOnlyEmpty: checked as boolean})}
                            />
                            <Label htmlFor="updateOnlyEmpty">Update only accounts without current value</Label>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold">Selected Accounts ({selectedAccounts.filter(a => a.selected).length} accounts selected)</h4>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-3 px-4 font-semibold">
                            <Checkbox 
                              checked={selectedAccounts.every(a => a.selected)}
                              onCheckedChange={(checked) => {
                                setSelectedAccounts(selectedAccounts.map(a => ({...a, selected: checked as boolean})))
                              }}
                            />
                          </th>
                          <th className="text-left py-3 px-4 font-semibold">Account Code</th>
                          <th className="text-left py-3 px-4 font-semibold">Account Name</th>
                          <th className="text-left py-3 px-4 font-semibold">Type</th>
                          <th className="text-left py-3 px-4 font-semibold">Status</th>
                          <th className="text-left py-3 px-4 font-semibold">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {selectedAccounts.map((account, index) => (
                          <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                            <td className="py-3 px-4">
                              <Checkbox 
                                checked={account.selected}
                                onCheckedChange={(checked) => {
                                  setSelectedAccounts(selectedAccounts.map((a, i) => 
                                    i === index ? {...a, selected: checked as boolean} : a
                                  ))
                                }}
                              />
                            </td>
                            <td className="py-3 px-4 font-mono">{account.code}</td>
                            <td className="py-3 px-4">{account.name}</td>
                            <td className="py-3 px-4">
                              <span className={`font-medium ${getAccountTypeColor(account.type)}`}>
                                {account.type}
                              </span>
                            </td>
                            <td className="py-3 px-4">
                              <Badge className="bg-green-100 text-green-800">Active</Badge>
                            </td>
                            <td className="py-3 px-4">
                              <div className="flex gap-2 items-center">
              <Button variant="ghost" size="sm">
                                  <Edit className="h-4 w-4" />
                                </Button>
                                <Button variant="ghost" size="sm" className="text-red-600">
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold">Bulk Operation Summary</h4>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">
                        {selectedAccounts.length}
                      </div>
                      <div className="text-sm text-gray-600">Total Accounts</div>
                    </div>
                    <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">
                        {selectedAccounts.filter(a => a.selected).length}
                      </div>
                      <div className="text-sm text-gray-600">Selected Accounts</div>
                    </div>
                    <div className="text-center p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-purple-600">
                        {selectedAccounts.filter(a => a.selected).length}
                  </div>
                      <div className="text-sm text-gray-600">Accounts to be Updated</div>
                    </div>
                    <div className="text-center p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-orange-600">
                        2-3 min
                      </div>
                      <div className="text-sm text-gray-600">Estimated Time</div>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end gap-4 items-center">
              <Buttonvariant="outline" onClick={handleRefreshCwclassNameh4w4mr2PreviewChanges}>
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Preview Changes
                  </Button>
                  <Button onClick={handleBulkAction}>
                    <Settings className="h-4 w-4 mr-2" />
                    Start Bulk Update
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* History Tab */}
          <TabsContent value="history" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-gray-500" />
                  Import/Export History
                </CardTitle>
                <CardDescription>
                  View history of all import and export operations
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-semibold">Date/Time</th>
                        <th className="text-left py-3 px-4 font-semibold">Operation</th>
                        <th className="text-left py-3 px-4 font-semibold">File Name</th>
                        <th className="text-left py-3 px-4 font-semibold">Records</th>
                        <th className="text-left py-3 px-4 font-semibold">Status</th>
                        <th className="text-left py-3 px-4 font-semibold">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {importHistory.map((item, index) => (
                        <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                          <td className="py-3 px-4 font-mono text-sm">{item.date}</td>
                          <td className="py-3 px-4">
                            <Badge className={item.operation === 'Import' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'}>
                              {item.operation}
                            </Badge>
                          </td>
                          <td className="py-3 px-4 font-mono">{item.fileName}</td>
                          <td className="py-3 px-4">{item.records}</td>
                          <td className="py-3 px-4">{getStatusBadge(item.status)}</td>
                          <td className="py-3 px-4">
                            <div className="flex gap-2 items-center">
              <Button variant="ghost" size="sm">
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm">
                                <Download className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm" className="text-red-600">
                                <Trash2 className="h-4 w-4" />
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
          </TabsContent>
        </Tabs>

        {/* Templates Dialog */}
        <Dialog open={showTemplates} onOpenChange={setShowTemplates}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <FolderOpen className="h-5 w-5 text-blue-600" />
                Account Templates
              </DialogTitle>
              <DialogDescription>
                Choose from pre-built chart of accounts templates for different industries
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="templateFilter">Template</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="All Templates" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Templates</SelectItem>
                      <SelectItem value="manufacturing">Manufacturing</SelectItem>
                      <SelectItem value="trading">Trading</SelectItem>
                      <SelectItem value="service">Service</SelectItem>
                      <SelectItem value="retail">Retail</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="industryFilter">Industry</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="All Industries" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Industries</SelectItem>
                      <SelectItem value="it">IT</SelectItem>
                      <SelectItem value="healthcare">Healthcare</SelectItem>
                      <SelectItem value="finance">Finance</SelectItem>
                      <SelectItem value="manufacturing">Manufacturing</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="sizeFilter">Size</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="All Sizes" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Sizes</SelectItem>
                      <SelectItem value="small">Small</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="large">Large</SelectItem>
                      <SelectItem value="enterprise">Enterprise</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {templates.map((template, index) => (
                  <Card key={index} className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => handleTemplateImport(template)}>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold text-gray-900 dark:text-white">{template.name}</h3>
                        <Badge variant="outline">{template.size}</Badge>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{template.description}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Building className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-600">{template.industry}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <FileText className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-600">{template.accounts} accounts</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowTemplates(false)}>
                Cancel
              </Button>
              <Button>
                <Upload className="h-4 w-4 mr-2" />
                Import Template
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}
                  <Button onClick={handleBulkAction}>
                    <Settings className="h-4 w-4 mr-2" />
                    Start Bulk Update
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* History Tab */}
          <TabsContent value="history" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-gray-500" />
                  Import/Export History
                </CardTitle>
                <CardDescription>
                  View history of all import and export operations
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-semibold">Date/Time</th>
                        <th className="text-left py-3 px-4 font-semibold">Operation</th>
                        <th className="text-left py-3 px-4 font-semibold">File Name</th>
                        <th className="text-left py-3 px-4 font-semibold">Records</th>
                        <th className="text-left py-3 px-4 font-semibold">Status</th>
                        <th className="text-left py-3 px-4 font-semibold">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {importHistory.map((item, index) => (
                        <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                          <td className="py-3 px-4 font-mono text-sm">{item.date}</td>
                          <td className="py-3 px-4">
                            <Badge className={item.operation === 'Import' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'}>
                              {item.operation}
                            </Badge>
                          </td>
                          <td className="py-3 px-4 font-mono">{item.fileName}</td>
                          <td className="py-3 px-4">{item.records}</td>
                          <td className="py-3 px-4">{getStatusBadge(item.status)}</td>
                          <td className="py-3 px-4">
                            <div className="flex gap-2 items-center">
              'use client'

import { useState } from 'react'
import { 
  Upload, 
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
  Shield,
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
  Loader2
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

export default function BulkOperations() {
  const [activeTab, setActiveTab] = useState('import')
  const [showImportDialog, setShowImportDialog] = useState(false)
  const [showExportDialog, setShowExportDialog] = useState(false)
  const [showBulkManagement, setShowBulkManagement] = useState(false)
  const [showTemplates, setShowTemplates] = useState(false)

  const [importData, setImportData] = useState({
    importType: 'Excel',
    file: null,
    createNew: true,
    updateExisting: true,
    skipDuplicates: false,
    validateData: true
  })

  const [exportData, setExportData] = useState({
    exportFormat: 'Excel',
    includeHierarchy: true,
    includeBalances: true,
    includeGST: true,
    includeDescriptions: true,
    includeTransactions: false,
    accountType: 'All',
    accountStatus: 'All',
    dateRange: 'All'
  })

  const [bulkActions, setBulkActions] = useState({
    selectedAccounts: [],
    action: '',
    newValue: '',
    updateAll: true,
    updateOnlyCurrent: false,
    updateOnlyEmpty: false,
    validateChanges: true,
    showPreview: true,
    createBackup: true
  })

  const [selectedAccounts, setSelectedAccounts] = useState([
    { code: '1001', name: 'Cash in Hand', type: 'ASSET', status: 'Active', selected: true },
    { code: '1002', name: 'HDFC Bank', type: 'ASSET', status: 'Active', selected: true },
    { code: '1003', name: 'SBI Bank', type: 'ASSET', status: 'Active', selected: true },
    { code: '1010', name: 'Inventory', type: 'ASSET', status: 'Active', selected: true },
    { code: '1020', name: 'Accounts Receivable', type: 'ASSET', status: 'Active', selected: true },
    { code: '2001', name: 'Accounts Payable', type: 'LIABILITY', status: 'Active', selected: true },
    { code: '3001', name: 'Owner\'s Equity', type: 'EQUITY', status: 'Active', selected: true },
    { code: '4001', name: 'Sales Revenue', type: 'REVENUE', status: 'Active', selected: true },
    { code: '5001', name: 'Operating Expenses', type: 'EXPENSE', status: 'Active', selected: true }
  ])

  const [importHistory, setImportHistory] = useState([
    { date: '2024-03-20 14:30', operation: 'Import', fileName: 'accounts_import.xlsx', records: 156, status: 'Success' },
    { date: '2024-03-20 14:25', operation: 'Export', fileName: 'accounts_export.xlsx', records: 1247, status: 'Success' },
    { date: '2024-03-19 16:30', operation: 'Import', fileName: 'new_accounts.csv', records: 89, status: 'Success' },
    { date: '2024-03-19 16:25', operation: 'Export', fileName: 'chart_of_accounts.pdf', records: 1247, status: 'Success' },
    { date: '2024-03-18 14:20', operation: 'Import', fileName: 'bulk_accounts.xlsx', records: 234, status: 'Partial' },
    { date: '2024-03-18 14:15', operation: 'Export', fileName: 'accounts_backup.csv', records: 1247, status: 'Success' }
  ])

  const [templates, setTemplates] = useState([
    { name: 'Manufacturing Standard', industry: 'Manufacturing', size: 'Medium', accounts: 156, description: 'Standard manufacturing chart of accounts' },
    { name: 'IT Services Complete', industry: 'IT Services', size: 'Small', accounts: 89, description: 'Complete IT services chart of accounts' },
    { name: 'Retail Chain Template', industry: 'Retail', size: 'Large', accounts: 234, description: 'Retail chain chart of accounts' },
    { name: 'Healthcare Practice', industry: 'Healthcare', size: 'Small', accounts: 67, description: 'Healthcare practice chart of accounts' },
    { name: 'Financial Services', industry: 'Finance', size: 'Enterprise', accounts: 345, description: 'Financial services chart of accounts' },
    { name: 'Trading Company', industry: 'Trading', size: 'Medium', accounts: 123, description: 'Trading company chart of accounts' },
    { name: 'Restaurant Chain', industry: 'Food Service', size: 'Medium', accounts: 78, description: 'Restaurant chain chart of accounts' },
    { name: 'Construction Company', industry: 'Construction', size: 'Large', accounts: 189, description: 'Construction company chart of accounts' }
  ])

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
      case 'Success':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Success</Badge>
      case 'Partial':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Partial</Badge>
      case 'Failed':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Failed</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getAccountTypeColor = (type: string) => {
    switch (type) {
      case 'ASSET': return 'text-blue-600'
      case 'LIABILITIES': return 'text-red-600'
      case 'EQUITY': return 'text-green-600'
      case 'REVENUE': return 'text-purple-600'
      case 'EXPENSE': return 'text-orange-600'
      default: return 'text-gray-600'
    }
  }

  const handleImport = () => {
    console.log('Importing accounts:', importData)
    setShowImportDialog(false)
  }

  const handleExport = () => {
    console.log('Exporting accounts:', exportData)
    setShowExportDialog(false)
  }

  const handleBulkAction = () => {
    console.log('Performing bulk action:', bulkActions)
    setShowBulkManagement(false)
  }

  const handleTemplateImport = (template: any) => {
    console.log('Importing template:', template)
    setShowTemplates(false)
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
                <Upload className="h-8 w-8 text-indigo-600" />
                Bulk Operations
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                📊 Financial Management &gt; ⚙️ Settings &gt; 📤 Bulk Operations
              </p>
            </div>
            <div className="flex gap-2 items-center">
              <Button variant="outline" onClick={() => setShowTemplates(true)}>
                <FolderOpen className="h-4 w-4 mr-2" />
                Templates
              </Button>
              <Button className="bg-indigo-600 hover:bg-indigo-700 text-white">
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
            </div>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="import">Import Accounts</TabsTrigger>
            <TabsTrigger value="export">Export Accounts</TabsTrigger>
            <TabsTrigger value="management">Bulk Management</TabsTrigger>
            <TabsTrigger value="history">History</TabsTrigger>
          </TabsList>

          {/* Import Tab */}
          <TabsContent value="import" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Upload className="h-5 w-5 text-green-600" />
                  Import Accounts
                </CardTitle>
                <CardDescription>
                  Import accounts from Excel, CSV, or JSON files
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <Label htmlFor="importType">Import Type</Label>
                    <Select value={importData.importType} onValueChange={(value) => setImportData({...importData, importType: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Excel">Excel File</SelectItem>
                        <SelectItem value="CSV">CSV File</SelectItem>
                        <SelectItem value="JSON">JSON File</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                <div>
                    <Label htmlFor="file">File</Label>
                    <div className="flex gap-2">
                        <Input
                        id="file"
                          type="file"
                        accept=".xlsx,.csv,.json"
                        onChange={(e) => setImportData({...importData, file: e.target.files?.[0]})}
                      />
                      <Button variant="outline">
                        <FolderOpen className="h-4 w-4 mr-1" />
                        Browse
                      </Button>
                    </div>
                  </div>
                </div>

                    <div className="space-y-4">
                  <h4 className="font-semibold">Import Options</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="createNew" 
                        checked={importData.createNew}
                        onCheckedChange={(checked) => setImportData({...importData, createNew: checked as boolean})}
                      />
                      <Label htmlFor="createNew">Create new accounts</Label>
                          </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="updateExisting" 
                        checked={importData.updateExisting}
                        onCheckedChange={(checked) => setImportData({...importData, updateExisting: checked as boolean})}
                      />
                      <Label htmlFor="updateExisting">Update existing accounts</Label>
                        </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="skipDuplicates" 
                        checked={importData.skipDuplicates}
                        onCheckedChange={(checked) => setImportData({...importData, skipDuplicates: checked as boolean})}
                      />
                      <Label htmlFor="skipDuplicates">Skip duplicate accounts</Label>
                          </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="validateData" 
                        checked={importData.validateData}
                        onCheckedChange={(checked) => setImportData({...importData, validateData: checked as boolean})}
                      />
                      <Label htmlFor="validateData">Validate data before import</Label>
                    </div>
                  </div>
                    </div>

                <div className="space-y-4">
                  <h4 className="font-semibold">Field Mapping</h4>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-3 px-4 font-semibold">Excel Column</th>
                          <th className="text-left py-3 px-4 font-semibold">Chart of Accounts Field</th>
                          <th className="text-left py-3 px-4 font-semibold">Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-b">
                          <td className="py-3 px-4 font-mono">A (Code)</td>
                          <td className="py-3 px-4">Account Code</td>
                          <td className="py-3 px-4">
                            <Badge className="bg-green-100 text-green-800">Mapped</Badge>
                          </td>
                        </tr>
                        <tr className="border-b">
                          <td className="py-3 px-4 font-mono">B (Name)</td>
                          <td className="py-3 px-4">Account Name</td>
                          <td className="py-3 px-4">
                            <Badge className="bg-green-100 text-green-800">Mapped</Badge>
                          </td>
                        </tr>
                        <tr className="border-b">
                          <td className="py-3 px-4 font-mono">C (Type)</td>
                          <td className="py-3 px-4">Account Type</td>
                          <td className="py-3 px-4">
                            <Badge className="bg-green-100 text-green-800">Mapped</Badge>
                          </td>
                        </tr>
                        <tr className="border-b">
                          <td className="py-3 px-4 font-mono">D (Parent)</td>
                          <td className="py-3 px-4">Parent Account</td>
                          <td className="py-3 px-4">
                            <Badge className="bg-green-100 text-green-800">Mapped</Badge>
                          </td>
                        </tr>
                        <tr className="border-b">
                          <td className="py-3 px-4 font-mono">E (Balance)</td>
                          <td className="py-3 px-4">Opening Balance</td>
                          <td className="py-3 px-4">
                            <Badge className="bg-green-100 text-green-800">Mapped</Badge>
                          </td>
                        </tr>
                        <tr className="border-b">
                          <td className="py-3 px-4 font-mono">F (GST)</td>
                          <td className="py-3 px-4">GST Applicable</td>
                          <td className="py-3 px-4">
                            <Badge className="bg-green-100 text-green-800">Mapped</Badge>
                          </td>
                        </tr>
                        <tr className="border-b">
                          <td className="py-3 px-4 font-mono">G (Rate)</td>
                          <td className="py-3 px-4">GST Rate</td>
                          <td className="py-3 px-4">
                            <Badge className="bg-green-100 text-green-800">Mapped</Badge>
                          </td>
                        </tr>
                        <tr className="border-b">
                          <td className="py-3 px-4 font-mono">H (HSN)</td>
                          <td className="py-3 px-4">HSN Code</td>
                          <td className="py-3 px-4">
                            <Badge className="bg-green-100 text-green-800">Mapped</Badge>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="flex justify-end gap-4 items-center">
              <Button variant="outline">
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Preview Import
                  </Button>
                  <Button onClick={handleImport}>
                    <Upload className="h-4 w-4 mr-2" />
                    Start Import
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Export Tab */}
          <TabsContent value="export" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Download className="h-5 w-5 text-blue-600" />
                  Export Accounts
                </CardTitle>
                <CardDescription>
                  Export accounts to Excel, PDF, CSV, or JSON format
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="exportFormat">Export Format</Label>
                    <Select value={exportData.exportFormat} onValueChange={(value) => setExportData({...exportData, exportFormat: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Excel">Excel (.xlsx)</SelectItem>
                        <SelectItem value="PDF">PDF (.pdf)</SelectItem>
                        <SelectItem value="CSV">CSV (.csv)</SelectItem>
                        <SelectItem value="JSON">JSON (.json)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="accountType">Account Type</Label>
                    <Select value={exportData.accountType} onValueChange={(value) => setExportData({...exportData, accountType: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="All">All Types</SelectItem>
                        <SelectItem value="Assets">Assets</SelectItem>
                        <SelectItem value="Liabilities">Liabilities</SelectItem>
                        <SelectItem value="Equity">Equity</SelectItem>
                        <SelectItem value="Revenue">Revenue</SelectItem>
                        <SelectItem value="Expenses">Expenses</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="accountStatus">Account Status</Label>
                    <Select value={exportData.accountStatus} onValueChange={(value) => setExportData({...exportData, accountStatus: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="All">All Status</SelectItem>
                        <SelectItem value="Active">Active</SelectItem>
                        <SelectItem value="Inactive">Inactive</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="dateRange">Date Range</Label>
                    <Select value={exportData.dateRange} onValueChange={(value) => setExportData({...exportData, dateRange: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="All">All Dates</SelectItem>
                        <SelectItem value="Created">Created Date</SelectItem>
                        <SelectItem value="Modified">Modified Date</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h4 className="font-semibold">Export Options</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="includeHierarchy" 
                        checked={exportData.includeHierarchy}
                        onCheckedChange={(checked) => setExportData({...exportData, includeHierarchy: checked as boolean})}
                      />
                      <Label htmlFor="includeHierarchy">Include account hierarchy</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="includeBalances" 
                        checked={exportData.includeBalances}
                        onCheckedChange={(checked) => setExportData({...exportData, includeBalances: checked as boolean})}
                      />
                      <Label htmlFor="includeBalances">Include opening balances</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="includeGST" 
                        checked={exportData.includeGST}
                        onCheckedChange={(checked) => setExportData({...exportData, includeGST: checked as boolean})}
                      />
                      <Label htmlFor="includeGST">Include GST information</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="includeDescriptions" 
                        checked={exportData.includeDescriptions}
                        onCheckedChange={(checked) => setExportData({...exportData, includeDescriptions: checked as boolean})}
                      />
                      <Label htmlFor="includeDescriptions">Include account descriptions</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="includeTransactions" 
                        checked={exportData.includeTransactions}
                        onCheckedChange={(checked) => setExportData({...exportData, includeTransactions: checked as boolean})}
                      />
                      <Label htmlFor="includeTransactions">Include transaction history</Label>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end gap-4 items-center">
              <Button variant="outline">
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Preview Export
                  </Button>
                  <Button onClick={handleExport}>
                    <Download className="h-4 w-4 mr-2" />
                    Export Now
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Bulk Management Tab */}
          <TabsContent value="management" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5 text-purple-600" />
                  Bulk Account Management
                </CardTitle>
                <CardDescription>
                  Perform bulk operations on selected accounts
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <h4 className="font-semibold">Bulk Actions</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                      <Label htmlFor="selectedAccounts">Select Accounts</Label>
                      <Select value={bulkActions.selectedAccounts.length.toString()} onValueChange={(value) => setBulkActions({...bulkActions, selectedAccounts: []})}>
                    <SelectTrigger>
                          <SelectValue placeholder="All Active Accounts" />
                    </SelectTrigger>
                    <SelectContent>
                          <SelectItem value="all">All Active Accounts</SelectItem>
                          <SelectItem value="selected">Selected Accounts</SelectItem>
                          <SelectItem value="filtered">Filtered Accounts</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                      <Label htmlFor="action">Bulk Action</Label>
                      <Select value={bulkActions.action} onValueChange={(value) => setBulkActions({...bulkActions, action: value})}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select action" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="activate">Activate Selected Accounts</SelectItem>
                          <SelectItem value="deactivate">Deactivate Selected Accounts</SelectItem>
                          <SelectItem value="delete">Delete Selected Accounts</SelectItem>
                          <SelectItem value="updateProperties">Update Account Properties</SelectItem>
                          <SelectItem value="updateGST">Update GST Settings</SelectItem>
                          <SelectItem value="updateParent">Update Parent Account</SelectItem>
                          <SelectItem value="updateType">Update Account Type</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  
                  {bulkActions.action && (
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="newValue">New Value</Label>
                        <Input
                          id="newValue"
                          value={bulkActions.newValue}
                          onChange={(e) => setBulkActions({...bulkActions, newValue: e.target.value})}
                          placeholder="Enter new value"
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label>Update Options</Label>
                        <div className="space-y-2">
                          <div className="flex items-center space-x-2">
                            <Checkbox 
                              id="updateAll" 
                              checked={bulkActions.updateAll}
                              onCheckedChange={(checked) => setBulkActions({...bulkActions, updateAll: checked as boolean})}
                            />
                            <Label htmlFor="updateAll">Update all selected accounts</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                          <Checkbox 
                              id="updateOnlyCurrent" 
                              checked={bulkActions.updateOnlyCurrent}
                              onCheckedChange={(checked) => setBulkActions({...bulkActions, updateOnlyCurrent: checked as boolean})}
                            />
                            <Label htmlFor="updateOnlyCurrent">Update only accounts with current value</Label>
                            </div>
                          <div className="flex items-center space-x-2">
                            <Checkbox 
                              id="updateOnlyEmpty" 
                              checked={bulkActions.updateOnlyEmpty}
                              onCheckedChange={(checked) => setBulkActions({...bulkActions, updateOnlyEmpty: checked as boolean})}
                            />
                            <Label htmlFor="updateOnlyEmpty">Update only accounts without current value</Label>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold">Selected Accounts ({selectedAccounts.filter(a => a.selected).length} accounts selected)</h4>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-3 px-4 font-semibold">
                            <Checkbox 
                              checked={selectedAccounts.every(a => a.selected)}
                              onCheckedChange={(checked) => {
                                setSelectedAccounts(selectedAccounts.map(a => ({...a, selected: checked as boolean})))
                              }}
                            />
                          </th>
                          <th className="text-left py-3 px-4 font-semibold">Account Code</th>
                          <th className="text-left py-3 px-4 font-semibold">Account Name</th>
                          <th className="text-left py-3 px-4 font-semibold">Type</th>
                          <th className="text-left py-3 px-4 font-semibold">Status</th>
                          <th className="text-left py-3 px-4 font-semibold">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {selectedAccounts.map((account, index) => (
                          <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                            <td className="py-3 px-4">
                              <Checkbox 
                                checked={account.selected}
                                onCheckedChange={(checked) => {
                                  setSelectedAccounts(selectedAccounts.map((a, i) => 
                                    i === index ? {...a, selected: checked as boolean} : a
                                  ))
                                }}
                              />
                            </td>
                            <td className="py-3 px-4 font-mono">{account.code}</td>
                            <td className="py-3 px-4">{account.name}</td>
                            <td className="py-3 px-4">
                              <span className={`font-medium ${getAccountTypeColor(account.type)}`}>
                                {account.type}
                              </span>
                            </td>
                            <td className="py-3 px-4">
                              <Badge className="bg-green-100 text-green-800">Active</Badge>
                            </td>
                            <td className="py-3 px-4">
                              <div className="flex gap-2 items-center">
              <Button variant="ghost" size="sm">
                                  <Edit className="h-4 w-4" />
                                </Button>
                                <Button variant="ghost" size="sm" className="text-red-600">
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold">Bulk Operation Summary</h4>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">
                        {selectedAccounts.length}
                      </div>
                      <div className="text-sm text-gray-600">Total Accounts</div>
                    </div>
                    <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">
                        {selectedAccounts.filter(a => a.selected).length}
                      </div>
                      <div className="text-sm text-gray-600">Selected Accounts</div>
                    </div>
                    <div className="text-center p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-purple-600">
                        {selectedAccounts.filter(a => a.selected).length}
                  </div>
                      <div className="text-sm text-gray-600">Accounts to be Updated</div>
                    </div>
                    <div className="text-center p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-orange-600">
                        2-3 min
                      </div>
                      <div className="text-sm text-gray-600">Estimated Time</div>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end gap-4 items-center">
              <Button variant="outline">
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Preview Changes
                  </Button>
                  <Button onClick={handleBulkAction}>
                    <Settings className="h-4 w-4 mr-2" />
                    Start Bulk Update
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* History Tab */}
          <TabsContent value="history" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-gray-500" />
                  Import/Export History
                </CardTitle>
                <CardDescription>
                  View history of all import and export operations
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-semibold">Date/Time</th>
                        <th className="text-left py-3 px-4 font-semibold">Operation</th>
                        <th className="text-left py-3 px-4 font-semibold">File Name</th>
                        <th className="text-left py-3 px-4 font-semibold">Records</th>
                        <th className="text-left py-3 px-4 font-semibold">Status</th>
                        <th className="text-left py-3 px-4 font-semibold">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {importHistory.map((item, index) => (
                        <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                          <td className="py-3 px-4 font-mono text-sm">{item.date}</td>
                          <td className="py-3 px-4">
                            <Badge className={item.operation === 'Import' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'}>
                              {item.operation}
                            </Badge>
                          </td>
                          <td className="py-3 px-4 font-mono">{item.fileName}</td>
                          <td className="py-3 px-4">{item.records}</td>
                          <td className="py-3 px-4">{getStatusBadge(item.status)}</td>
                          <td className="py-3 px-4">
                            <div className="flex gap-2 items-center">
              <Buttonvariant="ghost" size="sm" onClick={handleEyeclassNameh4w4}>
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm">
                                <Download className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm" className="text-red-600">
                                <Trash2 className="h-4 w-4" />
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
          </TabsContent>
        </Tabs>

        {/* Templates Dialog */}
        <Dialog open={showTemplates} onOpenChange={setShowTemplates}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <FolderOpen className="h-5 w-5 text-blue-600" />
                Account Templates
              </DialogTitle>
              <DialogDescription>
                Choose from pre-built chart of accounts templates for different industries
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="templateFilter">Template</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="All Templates" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Templates</SelectItem>
                      <SelectItem value="manufacturing">Manufacturing</SelectItem>
                      <SelectItem value="trading">Trading</SelectItem>
                      <SelectItem value="service">Service</SelectItem>
                      <SelectItem value="retail">Retail</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="industryFilter">Industry</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="All Industries" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Industries</SelectItem>
                      <SelectItem value="it">IT</SelectItem>
                      <SelectItem value="healthcare">Healthcare</SelectItem>
                      <SelectItem value="finance">Finance</SelectItem>
                      <SelectItem value="manufacturing">Manufacturing</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="sizeFilter">Size</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="All Sizes" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Sizes</SelectItem>
                      <SelectItem value="small">Small</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="large">Large</SelectItem>
                      <SelectItem value="enterprise">Enterprise</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {templates.map((template, index) => (
                  <Card key={index} className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => handleTemplateImport(template)}>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold text-gray-900 dark:text-white">{template.name}</h3>
                        <Badge variant="outline">{template.size}</Badge>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{template.description}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Building className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-600">{template.industry}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <FileText className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-600">{template.accounts} accounts</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowTemplates(false)}>
                Cancel
              </Button>
              <Button>
                <Upload className="h-4 w-4 mr-2" />
                Import Template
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
  Upload, 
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
  Shield,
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
  Loader2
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

export default function BulkOperations() {
  const [activeTab, setActiveTab] = useState('import')
  const [showImportDialog, setShowImportDialog] = useState(false)
  const [showExportDialog, setShowExportDialog] = useState(false)
  const [showBulkManagement, setShowBulkManagement] = useState(false)
  const [showTemplates, setShowTemplates] = useState(false)

  const [importData, setImportData] = useState({
    importType: 'Excel',
    file: null,
    createNew: true,
    updateExisting: true,
    skipDuplicates: false,
    validateData: true
  })

  const [exportData, setExportData] = useState({
    exportFormat: 'Excel',
    includeHierarchy: true,
    includeBalances: true,
    includeGST: true,
    includeDescriptions: true,
    includeTransactions: false,
    accountType: 'All',
    accountStatus: 'All',
    dateRange: 'All'
  })

  const [bulkActions, setBulkActions] = useState({
    selectedAccounts: [],
    action: '',
    newValue: '',
    updateAll: true,
    updateOnlyCurrent: false,
    updateOnlyEmpty: false,
    validateChanges: true,
    showPreview: true,
    createBackup: true
  })

  const [selectedAccounts, setSelectedAccounts] = useState([
    { code: '1001', name: 'Cash in Hand', type: 'ASSET', status: 'Active', selected: true },
    { code: '1002', name: 'HDFC Bank', type: 'ASSET', status: 'Active', selected: true },
    { code: '1003', name: 'SBI Bank', type: 'ASSET', status: 'Active', selected: true },
    { code: '1010', name: 'Inventory', type: 'ASSET', status: 'Active', selected: true },
    { code: '1020', name: 'Accounts Receivable', type: 'ASSET', status: 'Active', selected: true },
    { code: '2001', name: 'Accounts Payable', type: 'LIABILITY', status: 'Active', selected: true },
    { code: '3001', name: 'Owner\'s Equity', type: 'EQUITY', status: 'Active', selected: true },
    { code: '4001', name: 'Sales Revenue', type: 'REVENUE', status: 'Active', selected: true },
    { code: '5001', name: 'Operating Expenses', type: 'EXPENSE', status: 'Active', selected: true }
  ])

  const [importHistory, setImportHistory] = useState([
    { date: '2024-03-20 14:30', operation: 'Import', fileName: 'accounts_import.xlsx', records: 156, status: 'Success' },
    { date: '2024-03-20 14:25', operation: 'Export', fileName: 'accounts_export.xlsx', records: 1247, status: 'Success' },
    { date: '2024-03-19 16:30', operation: 'Import', fileName: 'new_accounts.csv', records: 89, status: 'Success' },
    { date: '2024-03-19 16:25', operation: 'Export', fileName: 'chart_of_accounts.pdf', records: 1247, status: 'Success' },
    { date: '2024-03-18 14:20', operation: 'Import', fileName: 'bulk_accounts.xlsx', records: 234, status: 'Partial' },
    { date: '2024-03-18 14:15', operation: 'Export', fileName: 'accounts_backup.csv', records: 1247, status: 'Success' }
  ])

  const [templates, setTemplates] = useState([
    { name: 'Manufacturing Standard', industry: 'Manufacturing', size: 'Medium', accounts: 156, description: 'Standard manufacturing chart of accounts' },
    { name: 'IT Services Complete', industry: 'IT Services', size: 'Small', accounts: 89, description: 'Complete IT services chart of accounts' },
    { name: 'Retail Chain Template', industry: 'Retail', size: 'Large', accounts: 234, description: 'Retail chain chart of accounts' },
    { name: 'Healthcare Practice', industry: 'Healthcare', size: 'Small', accounts: 67, description: 'Healthcare practice chart of accounts' },
    { name: 'Financial Services', industry: 'Finance', size: 'Enterprise', accounts: 345, description: 'Financial services chart of accounts' },
    { name: 'Trading Company', industry: 'Trading', size: 'Medium', accounts: 123, description: 'Trading company chart of accounts' },
    { name: 'Restaurant Chain', industry: 'Food Service', size: 'Medium', accounts: 78, description: 'Restaurant chain chart of accounts' },
    { name: 'Construction Company', industry: 'Construction', size: 'Large', accounts: 189, description: 'Construction company chart of accounts' }
  ])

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
      case 'Success':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Success</Badge>
      case 'Partial':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Partial</Badge>
      case 'Failed':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Failed</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getAccountTypeColor = (type: string) => {
    switch (type) {
      case 'ASSET': return 'text-blue-600'
      case 'LIABILITIES': return 'text-red-600'
      case 'EQUITY': return 'text-green-600'
      case 'REVENUE': return 'text-purple-600'
      case 'EXPENSE': return 'text-orange-600'
      default: return 'text-gray-600'
    }
  }

  const handleImport = () => {
    console.log('Importing accounts:', importData)
    setShowImportDialog(false)
  }

  const handleExport = () => {
    console.log('Exporting accounts:', exportData)
    setShowExportDialog(false)
  }

  const handleBulkAction = () => {
    console.log('Performing bulk action:', bulkActions)
    setShowBulkManagement(false)
  }

  const handleTemplateImport = (template: any) => {
    console.log('Importing template:', template)
    setShowTemplates(false)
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
                <Upload className="h-8 w-8 text-indigo-600" />
                Bulk Operations
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                📊 Financial Management &gt; ⚙️ Settings &gt; 📤 Bulk Operations
              </p>
            </div>
            <div className="flex gap-2 items-center">
              <Button variant="outline" onClick={() => setShowTemplates(true)}>
                <FolderOpen className="h-4 w-4 mr-2" />
                Templates
              </Button>
              <Button className="bg-indigo-600 hover:bg-indigo-700 text-white">
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
            </div>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="import">Import Accounts</TabsTrigger>
            <TabsTrigger value="export">Export Accounts</TabsTrigger>
            <TabsTrigger value="management">Bulk Management</TabsTrigger>
            <TabsTrigger value="history">History</TabsTrigger>
          </TabsList>

          {/* Import Tab */}
          <TabsContent value="import" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Upload className="h-5 w-5 text-green-600" />
                  Import Accounts
                </CardTitle>
                <CardDescription>
                  Import accounts from Excel, CSV, or JSON files
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <Label htmlFor="importType">Import Type</Label>
                    <Select value={importData.importType} onValueChange={(value) => setImportData({...importData, importType: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Excel">Excel File</SelectItem>
                        <SelectItem value="CSV">CSV File</SelectItem>
                        <SelectItem value="JSON">JSON File</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                <div>
                    <Label htmlFor="file">File</Label>
                    <div className="flex gap-2">
                        <Input
                        id="file"
                          type="file"
                        accept=".xlsx,.csv,.json"
                        onChange={(e) => setImportData({...importData, file: e.target.files?.[0]})}
                      />
                      <Button variant="outline">
                        <FolderOpen className="h-4 w-4 mr-1" />
                        Browse
                      </Button>
                    </div>
                  </div>
                </div>

                    <div className="space-y-4">
                  <h4 className="font-semibold">Import Options</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="createNew" 
                        checked={importData.createNew}
                        onCheckedChange={(checked) => setImportData({...importData, createNew: checked as boolean})}
                      />
                      <Label htmlFor="createNew">Create new accounts</Label>
                          </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="updateExisting" 
                        checked={importData.updateExisting}
                        onCheckedChange={(checked) => setImportData({...importData, updateExisting: checked as boolean})}
                      />
                      <Label htmlFor="updateExisting">Update existing accounts</Label>
                        </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="skipDuplicates" 
                        checked={importData.skipDuplicates}
                        onCheckedChange={(checked) => setImportData({...importData, skipDuplicates: checked as boolean})}
                      />
                      <Label htmlFor="skipDuplicates">Skip duplicate accounts</Label>
                          </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="validateData" 
                        checked={importData.validateData}
                        onCheckedChange={(checked) => setImportData({...importData, validateData: checked as boolean})}
                      />
                      <Label htmlFor="validateData">Validate data before import</Label>
                    </div>
                  </div>
                    </div>

                <div className="space-y-4">
                  <h4 className="font-semibold">Field Mapping</h4>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-3 px-4 font-semibold">Excel Column</th>
                          <th className="text-left py-3 px-4 font-semibold">Chart of Accounts Field</th>
                          <th className="text-left py-3 px-4 font-semibold">Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-b">
                          <td className="py-3 px-4 font-mono">A (Code)</td>
                          <td className="py-3 px-4">Account Code</td>
                          <td className="py-3 px-4">
                            <Badge className="bg-green-100 text-green-800">Mapped</Badge>
                          </td>
                        </tr>
                        <tr className="border-b">
                          <td className="py-3 px-4 font-mono">B (Name)</td>
                          <td className="py-3 px-4">Account Name</td>
                          <td className="py-3 px-4">
                            <Badge className="bg-green-100 text-green-800">Mapped</Badge>
                          </td>
                        </tr>
                        <tr className="border-b">
                          <td className="py-3 px-4 font-mono">C (Type)</td>
                          <td className="py-3 px-4">Account Type</td>
                          <td className="py-3 px-4">
                            <Badge className="bg-green-100 text-green-800">Mapped</Badge>
                          </td>
                        </tr>
                        <tr className="border-b">
                          <td className="py-3 px-4 font-mono">D (Parent)</td>
                          <td className="py-3 px-4">Parent Account</td>
                          <td className="py-3 px-4">
                            <Badge className="bg-green-100 text-green-800">Mapped</Badge>
                          </td>
                        </tr>
                        <tr className="border-b">
                          <td className="py-3 px-4 font-mono">E (Balance)</td>
                          <td className="py-3 px-4">Opening Balance</td>
                          <td className="py-3 px-4">
                            <Badge className="bg-green-100 text-green-800">Mapped</Badge>
                          </td>
                        </tr>
                        <tr className="border-b">
                          <td className="py-3 px-4 font-mono">F (GST)</td>
                          <td className="py-3 px-4">GST Applicable</td>
                          <td className="py-3 px-4">
                            <Badge className="bg-green-100 text-green-800">Mapped</Badge>
                          </td>
                        </tr>
                        <tr className="border-b">
                          <td className="py-3 px-4 font-mono">G (Rate)</td>
                          <td className="py-3 px-4">GST Rate</td>
                          <td className="py-3 px-4">
                            <Badge className="bg-green-100 text-green-800">Mapped</Badge>
                          </td>
                        </tr>
                        <tr className="border-b">
                          <td className="py-3 px-4 font-mono">H (HSN)</td>
                          <td className="py-3 px-4">HSN Code</td>
                          <td className="py-3 px-4">
                            <Badge className="bg-green-100 text-green-800">Mapped</Badge>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="flex justify-end gap-4 items-center">
              <Button variant="outline">
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Preview Import
                  </Button>
                  <Button onClick={handleImport}>
                    <Upload className="h-4 w-4 mr-2" />
                    Start Import
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Export Tab */}
          <TabsContent value="export" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Download className="h-5 w-5 text-blue-600" />
                  Export Accounts
                </CardTitle>
                <CardDescription>
                  Export accounts to Excel, PDF, CSV, or JSON format
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="exportFormat">Export Format</Label>
                    <Select value={exportData.exportFormat} onValueChange={(value) => setExportData({...exportData, exportFormat: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Excel">Excel (.xlsx)</SelectItem>
                        <SelectItem value="PDF">PDF (.pdf)</SelectItem>
                        <SelectItem value="CSV">CSV (.csv)</SelectItem>
                        <SelectItem value="JSON">JSON (.json)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="accountType">Account Type</Label>
                    <Select value={exportData.accountType} onValueChange={(value) => setExportData({...exportData, accountType: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="All">All Types</SelectItem>
                        <SelectItem value="Assets">Assets</SelectItem>
                        <SelectItem value="Liabilities">Liabilities</SelectItem>
                        <SelectItem value="Equity">Equity</SelectItem>
                        <SelectItem value="Revenue">Revenue</SelectItem>
                        <SelectItem value="Expenses">Expenses</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="accountStatus">Account Status</Label>
                    <Select value={exportData.accountStatus} onValueChange={(value) => setExportData({...exportData, accountStatus: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="All">All Status</SelectItem>
                        <SelectItem value="Active">Active</SelectItem>
                        <SelectItem value="Inactive">Inactive</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="dateRange">Date Range</Label>
                    <Select value={exportData.dateRange} onValueChange={(value) => setExportData({...exportData, dateRange: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="All">All Dates</SelectItem>
                        <SelectItem value="Created">Created Date</SelectItem>
                        <SelectItem value="Modified">Modified Date</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h4 className="font-semibold">Export Options</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="includeHierarchy" 
                        checked={exportData.includeHierarchy}
                        onCheckedChange={(checked) => setExportData({...exportData, includeHierarchy: checked as boolean})}
                      />
                      <Label htmlFor="includeHierarchy">Include account hierarchy</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="includeBalances" 
                        checked={exportData.includeBalances}
                        onCheckedChange={(checked) => setExportData({...exportData, includeBalances: checked as boolean})}
                      />
                      <Label htmlFor="includeBalances">Include opening balances</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="includeGST" 
                        checked={exportData.includeGST}
                        onCheckedChange={(checked) => setExportData({...exportData, includeGST: checked as boolean})}
                      />
                      <Label htmlFor="includeGST">Include GST information</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="includeDescriptions" 
                        checked={exportData.includeDescriptions}
                        onCheckedChange={(checked) => setExportData({...exportData, includeDescriptions: checked as boolean})}
                      />
                      <Label htmlFor="includeDescriptions">Include account descriptions</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="includeTransactions" 
                        checked={exportData.includeTransactions}
                        onCheckedChange={(checked) => setExportData({...exportData, includeTransactions: checked as boolean})}
                      />
                      <Label htmlFor="includeTransactions">Include transaction history</Label>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end gap-4 items-center">
              <Button variant="outline">
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Preview Export
                  </Button>
                  <Button onClick={handleExport}>
                    <Download className="h-4 w-4 mr-2" />
                    Export Now
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Bulk Management Tab */}
          <TabsContent value="management" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5 text-purple-600" />
                  Bulk Account Management
                </CardTitle>
                <CardDescription>
                  Perform bulk operations on selected accounts
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <h4 className="font-semibold">Bulk Actions</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                      <Label htmlFor="selectedAccounts">Select Accounts</Label>
                      <Select value={bulkActions.selectedAccounts.length.toString()} onValueChange={(value) => setBulkActions({...bulkActions, selectedAccounts: []})}>
                    <SelectTrigger>
                          <SelectValue placeholder="All Active Accounts" />
                    </SelectTrigger>
                    <SelectContent>
                          <SelectItem value="all">All Active Accounts</SelectItem>
                          <SelectItem value="selected">Selected Accounts</SelectItem>
                          <SelectItem value="filtered">Filtered Accounts</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                      <Label htmlFor="action">Bulk Action</Label>
                      <Select value={bulkActions.action} onValueChange={(value) => setBulkActions({...bulkActions, action: value})}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select action" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="activate">Activate Selected Accounts</SelectItem>
                          <SelectItem value="deactivate">Deactivate Selected Accounts</SelectItem>
                          <SelectItem value="delete">Delete Selected Accounts</SelectItem>
                          <SelectItem value="updateProperties">Update Account Properties</SelectItem>
                          <SelectItem value="updateGST">Update GST Settings</SelectItem>
                          <SelectItem value="updateParent">Update Parent Account</SelectItem>
                          <SelectItem value="updateType">Update Account Type</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  
                  {bulkActions.action && (
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="newValue">New Value</Label>
                        <Input
                          id="newValue"
                          value={bulkActions.newValue}
                          onChange={(e) => setBulkActions({...bulkActions, newValue: e.target.value})}
                          placeholder="Enter new value"
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label>Update Options</Label>
                        <div className="space-y-2">
                          <div className="flex items-center space-x-2">
                            <Checkbox 
                              id="updateAll" 
                              checked={bulkActions.updateAll}
                              onCheckedChange={(checked) => setBulkActions({...bulkActions, updateAll: checked as boolean})}
                            />
                            <Label htmlFor="updateAll">Update all selected accounts</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                          <Checkbox 
                              id="updateOnlyCurrent" 
                              checked={bulkActions.updateOnlyCurrent}
                              onCheckedChange={(checked) => setBulkActions({...bulkActions, updateOnlyCurrent: checked as boolean})}
                            />
                            <Label htmlFor="updateOnlyCurrent">Update only accounts with current value</Label>
                            </div>
                          <div className="flex items-center space-x-2">
                            <Checkbox 
                              id="updateOnlyEmpty" 
                              checked={bulkActions.updateOnlyEmpty}
                              onCheckedChange={(checked) => setBulkActions({...bulkActions, updateOnlyEmpty: checked as boolean})}
                            />
                            <Label htmlFor="updateOnlyEmpty">Update only accounts without current value</Label>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold">Selected Accounts ({selectedAccounts.filter(a => a.selected).length} accounts selected)</h4>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-3 px-4 font-semibold">
                            <Checkbox 
                              checked={selectedAccounts.every(a => a.selected)}
                              onCheckedChange={(checked) => {
                                setSelectedAccounts(selectedAccounts.map(a => ({...a, selected: checked as boolean})))
                              }}
                            />
                          </th>
                          <th className="text-left py-3 px-4 font-semibold">Account Code</th>
                          <th className="text-left py-3 px-4 font-semibold">Account Name</th>
                          <th className="text-left py-3 px-4 font-semibold">Type</th>
                          <th className="text-left py-3 px-4 font-semibold">Status</th>
                          <th className="text-left py-3 px-4 font-semibold">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {selectedAccounts.map((account, index) => (
                          <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                            <td className="py-3 px-4">
                              <Checkbox 
                                checked={account.selected}
                                onCheckedChange={(checked) => {
                                  setSelectedAccounts(selectedAccounts.map((a, i) => 
                                    i === index ? {...a, selected: checked as boolean} : a
                                  ))
                                }}
                              />
                            </td>
                            <td className="py-3 px-4 font-mono">{account.code}</td>
                            <td className="py-3 px-4">{account.name}</td>
                            <td className="py-3 px-4">
                              <span className={`font-medium ${getAccountTypeColor(account.type)}`}>
                                {account.type}
                              </span>
                            </td>
                            <td className="py-3 px-4">
                              <Badge className="bg-green-100 text-green-800">Active</Badge>
                            </td>
                            <td className="py-3 px-4">
                              <div className="flex gap-2 items-center">
              <Button variant="ghost" size="sm">
                                  <Edit className="h-4 w-4" />
                                </Button>
                                <Button variant="ghost" size="sm" className="text-red-600">
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold">Bulk Operation Summary</h4>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">
                        {selectedAccounts.length}
                      </div>
                      <div className="text-sm text-gray-600">Total Accounts</div>
                    </div>
                    <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">
                        {selectedAccounts.filter(a => a.selected).length}
                      </div>
                      <div className="text-sm text-gray-600">Selected Accounts</div>
                    </div>
                    <div className="text-center p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-purple-600">
                        {selectedAccounts.filter(a => a.selected).length}
                  </div>
                      <div className="text-sm text-gray-600">Accounts to be Updated</div>
                    </div>
                    <div className="text-center p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-orange-600">
                        2-3 min
                      </div>
                      <div className="text-sm text-gray-600">Estimated Time</div>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end gap-4 items-center">
              <Button variant="outline">
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Preview Changes
                  </Button>
                  <Button onClick={handleBulkAction}>
                    <Settings className="h-4 w-4 mr-2" />
                    Start Bulk Update
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* History Tab */}
          <TabsContent value="history" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-gray-500" />
                  Import/Export History
                </CardTitle>
                <CardDescription>
                  View history of all import and export operations
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-semibold">Date/Time</th>
                        <th className="text-left py-3 px-4 font-semibold">Operation</th>
                        <th className="text-left py-3 px-4 font-semibold">File Name</th>
                        <th className="text-left py-3 px-4 font-semibold">Records</th>
                        <th className="text-left py-3 px-4 font-semibold">Status</th>
                        <th className="text-left py-3 px-4 font-semibold">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {importHistory.map((item, index) => (
                        <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                          <td className="py-3 px-4 font-mono text-sm">{item.date}</td>
                          <td className="py-3 px-4">
                            <Badge className={item.operation === 'Import' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'}>
                              {item.operation}
                            </Badge>
                          </td>
                          <td className="py-3 px-4 font-mono">{item.fileName}</td>
                          <td className="py-3 px-4">{item.records}</td>
                          <td className="py-3 px-4">{getStatusBadge(item.status)}</td>
                          <td className="py-3 px-4">
                            <div className="flex gap-2 items-center">
              <Button variant="ghost" size="sm">
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Buttonvariant="ghost" size="sm" onClick={handleDownloadclassNameh4w4}>
                                <Download className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm" className="text-red-600">
                                <Trash2 className="h-4 w-4" />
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
          </TabsContent>
        </Tabs>

        {/* Templates Dialog */}
        <Dialog open={showTemplates} onOpenChange={setShowTemplates}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <FolderOpen className="h-5 w-5 text-blue-600" />
                Account Templates
              </DialogTitle>
              <DialogDescription>
                Choose from pre-built chart of accounts templates for different industries
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="templateFilter">Template</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="All Templates" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Templates</SelectItem>
                      <SelectItem value="manufacturing">Manufacturing</SelectItem>
                      <SelectItem value="trading">Trading</SelectItem>
                      <SelectItem value="service">Service</SelectItem>
                      <SelectItem value="retail">Retail</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="industryFilter">Industry</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="All Industries" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Industries</SelectItem>
                      <SelectItem value="it">IT</SelectItem>
                      <SelectItem value="healthcare">Healthcare</SelectItem>
                      <SelectItem value="finance">Finance</SelectItem>
                      <SelectItem value="manufacturing">Manufacturing</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="sizeFilter">Size</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="All Sizes" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Sizes</SelectItem>
                      <SelectItem value="small">Small</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="large">Large</SelectItem>
                      <SelectItem value="enterprise">Enterprise</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {templates.map((template, index) => (
                  <Card key={index} className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => handleTemplateImport(template)}>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold text-gray-900 dark:text-white">{template.name}</h3>
                        <Badge variant="outline">{template.size}</Badge>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{template.description}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Building className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-600">{template.industry}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <FileText className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-600">{template.accounts} accounts</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowTemplates(false)}>
                Cancel
              </Button>
              <Button>
                <Upload className="h-4 w-4 mr-2" />
                Import Template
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
  Upload, 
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
  Shield,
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
  Loader2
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

export default function BulkOperations() {
  const [activeTab, setActiveTab] = useState('import')
  const [showImportDialog, setShowImportDialog] = useState(false)
  const [showExportDialog, setShowExportDialog] = useState(false)
  const [showBulkManagement, setShowBulkManagement] = useState(false)
  const [showTemplates, setShowTemplates] = useState(false)

  const [importData, setImportData] = useState({
    importType: 'Excel',
    file: null,
    createNew: true,
    updateExisting: true,
    skipDuplicates: false,
    validateData: true
  })

  const [exportData, setExportData] = useState({
    exportFormat: 'Excel',
    includeHierarchy: true,
    includeBalances: true,
    includeGST: true,
    includeDescriptions: true,
    includeTransactions: false,
    accountType: 'All',
    accountStatus: 'All',
    dateRange: 'All'
  })

  const [bulkActions, setBulkActions] = useState({
    selectedAccounts: [],
    action: '',
    newValue: '',
    updateAll: true,
    updateOnlyCurrent: false,
    updateOnlyEmpty: false,
    validateChanges: true,
    showPreview: true,
    createBackup: true
  })

  const [selectedAccounts, setSelectedAccounts] = useState([
    { code: '1001', name: 'Cash in Hand', type: 'ASSET', status: 'Active', selected: true },
    { code: '1002', name: 'HDFC Bank', type: 'ASSET', status: 'Active', selected: true },
    { code: '1003', name: 'SBI Bank', type: 'ASSET', status: 'Active', selected: true },
    { code: '1010', name: 'Inventory', type: 'ASSET', status: 'Active', selected: true },
    { code: '1020', name: 'Accounts Receivable', type: 'ASSET', status: 'Active', selected: true },
    { code: '2001', name: 'Accounts Payable', type: 'LIABILITY', status: 'Active', selected: true },
    { code: '3001', name: 'Owner\'s Equity', type: 'EQUITY', status: 'Active', selected: true },
    { code: '4001', name: 'Sales Revenue', type: 'REVENUE', status: 'Active', selected: true },
    { code: '5001', name: 'Operating Expenses', type: 'EXPENSE', status: 'Active', selected: true }
  ])

  const [importHistory, setImportHistory] = useState([
    { date: '2024-03-20 14:30', operation: 'Import', fileName: 'accounts_import.xlsx', records: 156, status: 'Success' },
    { date: '2024-03-20 14:25', operation: 'Export', fileName: 'accounts_export.xlsx', records: 1247, status: 'Success' },
    { date: '2024-03-19 16:30', operation: 'Import', fileName: 'new_accounts.csv', records: 89, status: 'Success' },
    { date: '2024-03-19 16:25', operation: 'Export', fileName: 'chart_of_accounts.pdf', records: 1247, status: 'Success' },
    { date: '2024-03-18 14:20', operation: 'Import', fileName: 'bulk_accounts.xlsx', records: 234, status: 'Partial' },
    { date: '2024-03-18 14:15', operation: 'Export', fileName: 'accounts_backup.csv', records: 1247, status: 'Success' }
  ])

  const [templates, setTemplates] = useState([
    { name: 'Manufacturing Standard', industry: 'Manufacturing', size: 'Medium', accounts: 156, description: 'Standard manufacturing chart of accounts' },
    { name: 'IT Services Complete', industry: 'IT Services', size: 'Small', accounts: 89, description: 'Complete IT services chart of accounts' },
    { name: 'Retail Chain Template', industry: 'Retail', size: 'Large', accounts: 234, description: 'Retail chain chart of accounts' },
    { name: 'Healthcare Practice', industry: 'Healthcare', size: 'Small', accounts: 67, description: 'Healthcare practice chart of accounts' },
    { name: 'Financial Services', industry: 'Finance', size: 'Enterprise', accounts: 345, description: 'Financial services chart of accounts' },
    { name: 'Trading Company', industry: 'Trading', size: 'Medium', accounts: 123, description: 'Trading company chart of accounts' },
    { name: 'Restaurant Chain', industry: 'Food Service', size: 'Medium', accounts: 78, description: 'Restaurant chain chart of accounts' },
    { name: 'Construction Company', industry: 'Construction', size: 'Large', accounts: 189, description: 'Construction company chart of accounts' }
  ])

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
      case 'Success':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Success</Badge>
      case 'Partial':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Partial</Badge>
      case 'Failed':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Failed</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getAccountTypeColor = (type: string) => {
    switch (type) {
      case 'ASSET': return 'text-blue-600'
      case 'LIABILITIES': return 'text-red-600'
      case 'EQUITY': return 'text-green-600'
      case 'REVENUE': return 'text-purple-600'
      case 'EXPENSE': return 'text-orange-600'
      default: return 'text-gray-600'
    }
  }

  const handleImport = () => {
    console.log('Importing accounts:', importData)
    setShowImportDialog(false)
  }

  const handleExport = () => {
    console.log('Exporting accounts:', exportData)
    setShowExportDialog(false)
  }

  const handleBulkAction = () => {
    console.log('Performing bulk action:', bulkActions)
    setShowBulkManagement(false)
  }

  const handleTemplateImport = (template: any) => {
    console.log('Importing template:', template)
    setShowTemplates(false)
  }

  
  const handleTrash2classNameh4w4 = () => {
    console.log('<Trash2 className="h-4 w-4" /> clicked');
    // TODO: Implement <Trash2 className="h-4 w-4" /> functionality
  };
return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                <Upload className="h-8 w-8 text-indigo-600" />
                Bulk Operations
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                📊 Financial Management &gt; ⚙️ Settings &gt; 📤 Bulk Operations
              </p>
            </div>
            <div className="flex gap-2 items-center">
              <Button variant="outline" onClick={() => setShowTemplates(true)}>
                <FolderOpen className="h-4 w-4 mr-2" />
                Templates
              </Button>
              <Button className="bg-indigo-600 hover:bg-indigo-700 text-white">
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
            </div>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="import">Import Accounts</TabsTrigger>
            <TabsTrigger value="export">Export Accounts</TabsTrigger>
            <TabsTrigger value="management">Bulk Management</TabsTrigger>
            <TabsTrigger value="history">History</TabsTrigger>
          </TabsList>

          {/* Import Tab */}
          <TabsContent value="import" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Upload className="h-5 w-5 text-green-600" />
                  Import Accounts
                </CardTitle>
                <CardDescription>
                  Import accounts from Excel, CSV, or JSON files
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <Label htmlFor="importType">Import Type</Label>
                    <Select value={importData.importType} onValueChange={(value) => setImportData({...importData, importType: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Excel">Excel File</SelectItem>
                        <SelectItem value="CSV">CSV File</SelectItem>
                        <SelectItem value="JSON">JSON File</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                <div>
                    <Label htmlFor="file">File</Label>
                    <div className="flex gap-2">
                        <Input
                        id="file"
                          type="file"
                        accept=".xlsx,.csv,.json"
                        onChange={(e) => setImportData({...importData, file: e.target.files?.[0]})}
                      />
                      <Button variant="outline">
                        <FolderOpen className="h-4 w-4 mr-1" />
                        Browse
                      </Button>
                    </div>
                  </div>
                </div>

                    <div className="space-y-4">
                  <h4 className="font-semibold">Import Options</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="createNew" 
                        checked={importData.createNew}
                        onCheckedChange={(checked) => setImportData({...importData, createNew: checked as boolean})}
                      />
                      <Label htmlFor="createNew">Create new accounts</Label>
                          </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="updateExisting" 
                        checked={importData.updateExisting}
                        onCheckedChange={(checked) => setImportData({...importData, updateExisting: checked as boolean})}
                      />
                      <Label htmlFor="updateExisting">Update existing accounts</Label>
                        </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="skipDuplicates" 
                        checked={importData.skipDuplicates}
                        onCheckedChange={(checked) => setImportData({...importData, skipDuplicates: checked as boolean})}
                      />
                      <Label htmlFor="skipDuplicates">Skip duplicate accounts</Label>
                          </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="validateData" 
                        checked={importData.validateData}
                        onCheckedChange={(checked) => setImportData({...importData, validateData: checked as boolean})}
                      />
                      <Label htmlFor="validateData">Validate data before import</Label>
                    </div>
                  </div>
                    </div>

                <div className="space-y-4">
                  <h4 className="font-semibold">Field Mapping</h4>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-3 px-4 font-semibold">Excel Column</th>
                          <th className="text-left py-3 px-4 font-semibold">Chart of Accounts Field</th>
                          <th className="text-left py-3 px-4 font-semibold">Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-b">
                          <td className="py-3 px-4 font-mono">A (Code)</td>
                          <td className="py-3 px-4">Account Code</td>
                          <td className="py-3 px-4">
                            <Badge className="bg-green-100 text-green-800">Mapped</Badge>
                          </td>
                        </tr>
                        <tr className="border-b">
                          <td className="py-3 px-4 font-mono">B (Name)</td>
                          <td className="py-3 px-4">Account Name</td>
                          <td className="py-3 px-4">
                            <Badge className="bg-green-100 text-green-800">Mapped</Badge>
                          </td>
                        </tr>
                        <tr className="border-b">
                          <td className="py-3 px-4 font-mono">C (Type)</td>
                          <td className="py-3 px-4">Account Type</td>
                          <td className="py-3 px-4">
                            <Badge className="bg-green-100 text-green-800">Mapped</Badge>
                          </td>
                        </tr>
                        <tr className="border-b">
                          <td className="py-3 px-4 font-mono">D (Parent)</td>
                          <td className="py-3 px-4">Parent Account</td>
                          <td className="py-3 px-4">
                            <Badge className="bg-green-100 text-green-800">Mapped</Badge>
                          </td>
                        </tr>
                        <tr className="border-b">
                          <td className="py-3 px-4 font-mono">E (Balance)</td>
                          <td className="py-3 px-4">Opening Balance</td>
                          <td className="py-3 px-4">
                            <Badge className="bg-green-100 text-green-800">Mapped</Badge>
                          </td>
                        </tr>
                        <tr className="border-b">
                          <td className="py-3 px-4 font-mono">F (GST)</td>
                          <td className="py-3 px-4">GST Applicable</td>
                          <td className="py-3 px-4">
                            <Badge className="bg-green-100 text-green-800">Mapped</Badge>
                          </td>
                        </tr>
                        <tr className="border-b">
                          <td className="py-3 px-4 font-mono">G (Rate)</td>
                          <td className="py-3 px-4">GST Rate</td>
                          <td className="py-3 px-4">
                            <Badge className="bg-green-100 text-green-800">Mapped</Badge>
                          </td>
                        </tr>
                        <tr className="border-b">
                          <td className="py-3 px-4 font-mono">H (HSN)</td>
                          <td className="py-3 px-4">HSN Code</td>
                          <td className="py-3 px-4">
                            <Badge className="bg-green-100 text-green-800">Mapped</Badge>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="flex justify-end gap-4 items-center">
              <Button variant="outline">
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Preview Import
                  </Button>
                  <Button onClick={handleImport}>
                    <Upload className="h-4 w-4 mr-2" />
                    Start Import
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Export Tab */}
          <TabsContent value="export" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Download className="h-5 w-5 text-blue-600" />
                  Export Accounts
                </CardTitle>
                <CardDescription>
                  Export accounts to Excel, PDF, CSV, or JSON format
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="exportFormat">Export Format</Label>
                    <Select value={exportData.exportFormat} onValueChange={(value) => setExportData({...exportData, exportFormat: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Excel">Excel (.xlsx)</SelectItem>
                        <SelectItem value="PDF">PDF (.pdf)</SelectItem>
                        <SelectItem value="CSV">CSV (.csv)</SelectItem>
                        <SelectItem value="JSON">JSON (.json)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="accountType">Account Type</Label>
                    <Select value={exportData.accountType} onValueChange={(value) => setExportData({...exportData, accountType: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="All">All Types</SelectItem>
                        <SelectItem value="Assets">Assets</SelectItem>
                        <SelectItem value="Liabilities">Liabilities</SelectItem>
                        <SelectItem value="Equity">Equity</SelectItem>
                        <SelectItem value="Revenue">Revenue</SelectItem>
                        <SelectItem value="Expenses">Expenses</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="accountStatus">Account Status</Label>
                    <Select value={exportData.accountStatus} onValueChange={(value) => setExportData({...exportData, accountStatus: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="All">All Status</SelectItem>
                        <SelectItem value="Active">Active</SelectItem>
                        <SelectItem value="Inactive">Inactive</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="dateRange">Date Range</Label>
                    <Select value={exportData.dateRange} onValueChange={(value) => setExportData({...exportData, dateRange: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="All">All Dates</SelectItem>
                        <SelectItem value="Created">Created Date</SelectItem>
                        <SelectItem value="Modified">Modified Date</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h4 className="font-semibold">Export Options</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="includeHierarchy" 
                        checked={exportData.includeHierarchy}
                        onCheckedChange={(checked) => setExportData({...exportData, includeHierarchy: checked as boolean})}
                      />
                      <Label htmlFor="includeHierarchy">Include account hierarchy</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="includeBalances" 
                        checked={exportData.includeBalances}
                        onCheckedChange={(checked) => setExportData({...exportData, includeBalances: checked as boolean})}
                      />
                      <Label htmlFor="includeBalances">Include opening balances</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="includeGST" 
                        checked={exportData.includeGST}
                        onCheckedChange={(checked) => setExportData({...exportData, includeGST: checked as boolean})}
                      />
                      <Label htmlFor="includeGST">Include GST information</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="includeDescriptions" 
                        checked={exportData.includeDescriptions}
                        onCheckedChange={(checked) => setExportData({...exportData, includeDescriptions: checked as boolean})}
                      />
                      <Label htmlFor="includeDescriptions">Include account descriptions</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="includeTransactions" 
                        checked={exportData.includeTransactions}
                        onCheckedChange={(checked) => setExportData({...exportData, includeTransactions: checked as boolean})}
                      />
                      <Label htmlFor="includeTransactions">Include transaction history</Label>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end gap-4 items-center">
              <Button variant="outline">
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Preview Export
                  </Button>
                  <Button onClick={handleExport}>
                    <Download className="h-4 w-4 mr-2" />
                    Export Now
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Bulk Management Tab */}
          <TabsContent value="management" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5 text-purple-600" />
                  Bulk Account Management
                </CardTitle>
                <CardDescription>
                  Perform bulk operations on selected accounts
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <h4 className="font-semibold">Bulk Actions</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                      <Label htmlFor="selectedAccounts">Select Accounts</Label>
                      <Select value={bulkActions.selectedAccounts.length.toString()} onValueChange={(value) => setBulkActions({...bulkActions, selectedAccounts: []})}>
                    <SelectTrigger>
                          <SelectValue placeholder="All Active Accounts" />
                    </SelectTrigger>
                    <SelectContent>
                          <SelectItem value="all">All Active Accounts</SelectItem>
                          <SelectItem value="selected">Selected Accounts</SelectItem>
                          <SelectItem value="filtered">Filtered Accounts</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                      <Label htmlFor="action">Bulk Action</Label>
                      <Select value={bulkActions.action} onValueChange={(value) => setBulkActions({...bulkActions, action: value})}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select action" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="activate">Activate Selected Accounts</SelectItem>
                          <SelectItem value="deactivate">Deactivate Selected Accounts</SelectItem>
                          <SelectItem value="delete">Delete Selected Accounts</SelectItem>
                          <SelectItem value="updateProperties">Update Account Properties</SelectItem>
                          <SelectItem value="updateGST">Update GST Settings</SelectItem>
                          <SelectItem value="updateParent">Update Parent Account</SelectItem>
                          <SelectItem value="updateType">Update Account Type</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  
                  {bulkActions.action && (
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="newValue">New Value</Label>
                        <Input
                          id="newValue"
                          value={bulkActions.newValue}
                          onChange={(e) => setBulkActions({...bulkActions, newValue: e.target.value})}
                          placeholder="Enter new value"
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label>Update Options</Label>
                        <div className="space-y-2">
                          <div className="flex items-center space-x-2">
                            <Checkbox 
                              id="updateAll" 
                              checked={bulkActions.updateAll}
                              onCheckedChange={(checked) => setBulkActions({...bulkActions, updateAll: checked as boolean})}
                            />
                            <Label htmlFor="updateAll">Update all selected accounts</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                          <Checkbox 
                              id="updateOnlyCurrent" 
                              checked={bulkActions.updateOnlyCurrent}
                              onCheckedChange={(checked) => setBulkActions({...bulkActions, updateOnlyCurrent: checked as boolean})}
                            />
                            <Label htmlFor="updateOnlyCurrent">Update only accounts with current value</Label>
                            </div>
                          <div className="flex items-center space-x-2">
                            <Checkbox 
                              id="updateOnlyEmpty" 
                              checked={bulkActions.updateOnlyEmpty}
                              onCheckedChange={(checked) => setBulkActions({...bulkActions, updateOnlyEmpty: checked as boolean})}
                            />
                            <Label htmlFor="updateOnlyEmpty">Update only accounts without current value</Label>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold">Selected Accounts ({selectedAccounts.filter(a => a.selected).length} accounts selected)</h4>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-3 px-4 font-semibold">
                            <Checkbox 
                              checked={selectedAccounts.every(a => a.selected)}
                              onCheckedChange={(checked) => {
                                setSelectedAccounts(selectedAccounts.map(a => ({...a, selected: checked as boolean})))
                              }}
                            />
                          </th>
                          <th className="text-left py-3 px-4 font-semibold">Account Code</th>
                          <th className="text-left py-3 px-4 font-semibold">Account Name</th>
                          <th className="text-left py-3 px-4 font-semibold">Type</th>
                          <th className="text-left py-3 px-4 font-semibold">Status</th>
                          <th className="text-left py-3 px-4 font-semibold">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {selectedAccounts.map((account, index) => (
                          <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                            <td className="py-3 px-4">
                              <Checkbox 
                                checked={account.selected}
                                onCheckedChange={(checked) => {
                                  setSelectedAccounts(selectedAccounts.map((a, i) => 
                                    i === index ? {...a, selected: checked as boolean} : a
                                  ))
                                }}
                              />
                            </td>
                            <td className="py-3 px-4 font-mono">{account.code}</td>
                            <td className="py-3 px-4">{account.name}</td>
                            <td className="py-3 px-4">
                              <span className={`font-medium ${getAccountTypeColor(account.type)}`}>
                                {account.type}
                              </span>
                            </td>
                            <td className="py-3 px-4">
                              <Badge className="bg-green-100 text-green-800">Active</Badge>
                            </td>
                            <td className="py-3 px-4">
                              <div className="flex gap-2 items-center">
              <Button variant="ghost" size="sm">
                                  <Edit className="h-4 w-4" />
                                </Button>
                                <Button variant="ghost" size="sm" className="text-red-600">
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold">Bulk Operation Summary</h4>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">
                        {selectedAccounts.length}
                      </div>
                      <div className="text-sm text-gray-600">Total Accounts</div>
                    </div>
                    <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">
                        {selectedAccounts.filter(a => a.selected).length}
                      </div>
                      <div className="text-sm text-gray-600">Selected Accounts</div>
                    </div>
                    <div className="text-center p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-purple-600">
                        {selectedAccounts.filter(a => a.selected).length}
                  </div>
                      <div className="text-sm text-gray-600">Accounts to be Updated</div>
                    </div>
                    <div className="text-center p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-orange-600">
                        2-3 min
                      </div>
                      <div className="text-sm text-gray-600">Estimated Time</div>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end gap-4 items-center">
              <Button variant="outline">
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Preview Changes
                  </Button>
                  <Button onClick={handleBulkAction}>
                    <Settings className="h-4 w-4 mr-2" />
                    Start Bulk Update
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* History Tab */}
          <TabsContent value="history" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-gray-500" />
                  Import/Export History
                </CardTitle>
                <CardDescription>
                  View history of all import and export operations
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-semibold">Date/Time</th>
                        <th className="text-left py-3 px-4 font-semibold">Operation</th>
                        <th className="text-left py-3 px-4 font-semibold">File Name</th>
                        <th className="text-left py-3 px-4 font-semibold">Records</th>
                        <th className="text-left py-3 px-4 font-semibold">Status</th>
                        <th className="text-left py-3 px-4 font-semibold">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {importHistory.map((item, index) => (
                        <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                          <td className="py-3 px-4 font-mono text-sm">{item.date}</td>
                          <td className="py-3 px-4">
                            <Badge className={item.operation === 'Import' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'}>
                              {item.operation}
                            </Badge>
                          </td>
                          <td className="py-3 px-4 font-mono">{item.fileName}</td>
                          <td className="py-3 px-4">{item.records}</td>
                          <td className="py-3 px-4">{getStatusBadge(item.status)}</td>
                          <td className="py-3 px-4">
                            <div className="flex gap-2 items-center">
              <Button variant="ghost" size="sm">
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm">
                                <Download className="h-4 w-4" />
                              </Button>
                              <Buttonvariant="ghost" size="sm" className="text-red-600" onClick={handleTrash2classNameh4w4}>
                                <Trash2 className="h-4 w-4" />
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
          </TabsContent>
        </Tabs>

        {/* Templates Dialog */}
        <Dialog open={showTemplates} onOpenChange={setShowTemplates}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <FolderOpen className="h-5 w-5 text-blue-600" />
                Account Templates
              </DialogTitle>
              <DialogDescription>
                Choose from pre-built chart of accounts templates for different industries
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="templateFilter">Template</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="All Templates" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Templates</SelectItem>
                      <SelectItem value="manufacturing">Manufacturing</SelectItem>
                      <SelectItem value="trading">Trading</SelectItem>
                      <SelectItem value="service">Service</SelectItem>
                      <SelectItem value="retail">Retail</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="industryFilter">Industry</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="All Industries" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Industries</SelectItem>
                      <SelectItem value="it">IT</SelectItem>
                      <SelectItem value="healthcare">Healthcare</SelectItem>
                      <SelectItem value="finance">Finance</SelectItem>
                      <SelectItem value="manufacturing">Manufacturing</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="sizeFilter">Size</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="All Sizes" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Sizes</SelectItem>
                      <SelectItem value="small">Small</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="large">Large</SelectItem>
                      <SelectItem value="enterprise">Enterprise</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {templates.map((template, index) => (
                  <Card key={index} className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => handleTemplateImport(template)}>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold text-gray-900 dark:text-white">{template.name}</h3>
                        <Badge variant="outline">{template.size}</Badge>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{template.description}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Building className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-600">{template.industry}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <FileText className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-600">{template.accounts} accounts</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowTemplates(false)}>
                Cancel
              </Button>
              <Button>
                <Upload className="h-4 w-4 mr-2" />
                Import Template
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
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Templates Dialog */}
        <Dialog open={showTemplates} onOpenChange={setShowTemplates}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <FolderOpen className="h-5 w-5 text-blue-600" />
                Account Templates
              </DialogTitle>
              <DialogDescription>
                Choose from pre-built chart of accounts templates for different industries
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="templateFilter">Template</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="All Templates" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Templates</SelectItem>
                      <SelectItem value="manufacturing">Manufacturing</SelectItem>
                      <SelectItem value="trading">Trading</SelectItem>
                      <SelectItem value="service">Service</SelectItem>
                      <SelectItem value="retail">Retail</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="industryFilter">Industry</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="All Industries" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Industries</SelectItem>
                      <SelectItem value="it">IT</SelectItem>
                      <SelectItem value="healthcare">Healthcare</SelectItem>
                      <SelectItem value="finance">Finance</SelectItem>
                      <SelectItem value="manufacturing">Manufacturing</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="sizeFilter">Size</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="All Sizes" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Sizes</SelectItem>
                      <SelectItem value="small">Small</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="large">Large</SelectItem>
                      <SelectItem value="enterprise">Enterprise</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {templates.map((template, index) => (
                  <Card key={index} className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => handleTemplateImport(template)}>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold text-gray-900 dark:text-white">{template.name}</h3>
                        <Badge variant="outline">{template.size}</Badge>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{template.description}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Building className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-600">{template.industry}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <FileText className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-600">{template.accounts} accounts</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowTemplates(false)}>
                Cancel
              </Button>
              'use client'

import { useState } from 'react'
import { 
  Upload, 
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
  Shield,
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
  Loader2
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

export default function BulkOperations() {
  const [activeTab, setActiveTab] = useState('import')
  const [showImportDialog, setShowImportDialog] = useState(false)
  const [showExportDialog, setShowExportDialog] = useState(false)
  const [showBulkManagement, setShowBulkManagement] = useState(false)
  const [showTemplates, setShowTemplates] = useState(false)

  const [importData, setImportData] = useState({
    importType: 'Excel',
    file: null,
    createNew: true,
    updateExisting: true,
    skipDuplicates: false,
    validateData: true
  })

  const [exportData, setExportData] = useState({
    exportFormat: 'Excel',
    includeHierarchy: true,
    includeBalances: true,
    includeGST: true,
    includeDescriptions: true,
    includeTransactions: false,
    accountType: 'All',
    accountStatus: 'All',
    dateRange: 'All'
  })

  const [bulkActions, setBulkActions] = useState({
    selectedAccounts: [],
    action: '',
    newValue: '',
    updateAll: true,
    updateOnlyCurrent: false,
    updateOnlyEmpty: false,
    validateChanges: true,
    showPreview: true,
    createBackup: true
  })

  const [selectedAccounts, setSelectedAccounts] = useState([
    { code: '1001', name: 'Cash in Hand', type: 'ASSET', status: 'Active', selected: true },
    { code: '1002', name: 'HDFC Bank', type: 'ASSET', status: 'Active', selected: true },
    { code: '1003', name: 'SBI Bank', type: 'ASSET', status: 'Active', selected: true },
    { code: '1010', name: 'Inventory', type: 'ASSET', status: 'Active', selected: true },
    { code: '1020', name: 'Accounts Receivable', type: 'ASSET', status: 'Active', selected: true },
    { code: '2001', name: 'Accounts Payable', type: 'LIABILITY', status: 'Active', selected: true },
    { code: '3001', name: 'Owner\'s Equity', type: 'EQUITY', status: 'Active', selected: true },
    { code: '4001', name: 'Sales Revenue', type: 'REVENUE', status: 'Active', selected: true },
    { code: '5001', name: 'Operating Expenses', type: 'EXPENSE', status: 'Active', selected: true }
  ])

  const [importHistory, setImportHistory] = useState([
    { date: '2024-03-20 14:30', operation: 'Import', fileName: 'accounts_import.xlsx', records: 156, status: 'Success' },
    { date: '2024-03-20 14:25', operation: 'Export', fileName: 'accounts_export.xlsx', records: 1247, status: 'Success' },
    { date: '2024-03-19 16:30', operation: 'Import', fileName: 'new_accounts.csv', records: 89, status: 'Success' },
    { date: '2024-03-19 16:25', operation: 'Export', fileName: 'chart_of_accounts.pdf', records: 1247, status: 'Success' },
    { date: '2024-03-18 14:20', operation: 'Import', fileName: 'bulk_accounts.xlsx', records: 234, status: 'Partial' },
    { date: '2024-03-18 14:15', operation: 'Export', fileName: 'accounts_backup.csv', records: 1247, status: 'Success' }
  ])

  const [templates, setTemplates] = useState([
    { name: 'Manufacturing Standard', industry: 'Manufacturing', size: 'Medium', accounts: 156, description: 'Standard manufacturing chart of accounts' },
    { name: 'IT Services Complete', industry: 'IT Services', size: 'Small', accounts: 89, description: 'Complete IT services chart of accounts' },
    { name: 'Retail Chain Template', industry: 'Retail', size: 'Large', accounts: 234, description: 'Retail chain chart of accounts' },
    { name: 'Healthcare Practice', industry: 'Healthcare', size: 'Small', accounts: 67, description: 'Healthcare practice chart of accounts' },
    { name: 'Financial Services', industry: 'Finance', size: 'Enterprise', accounts: 345, description: 'Financial services chart of accounts' },
    { name: 'Trading Company', industry: 'Trading', size: 'Medium', accounts: 123, description: 'Trading company chart of accounts' },
    { name: 'Restaurant Chain', industry: 'Food Service', size: 'Medium', accounts: 78, description: 'Restaurant chain chart of accounts' },
    { name: 'Construction Company', industry: 'Construction', size: 'Large', accounts: 189, description: 'Construction company chart of accounts' }
  ])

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
      case 'Success':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Success</Badge>
      case 'Partial':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Partial</Badge>
      case 'Failed':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Failed</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getAccountTypeColor = (type: string) => {
    switch (type) {
      case 'ASSET': return 'text-blue-600'
      case 'LIABILITIES': return 'text-red-600'
      case 'EQUITY': return 'text-green-600'
      case 'REVENUE': return 'text-purple-600'
      case 'EXPENSE': return 'text-orange-600'
      default: return 'text-gray-600'
    }
  }

  const handleImport = () => {
    console.log('Importing accounts:', importData)
    setShowImportDialog(false)
  }

  const handleExport = () => {
    console.log('Exporting accounts:', exportData)
    setShowExportDialog(false)
  }

  const handleBulkAction = () => {
    console.log('Performing bulk action:', bulkActions)
    setShowBulkManagement(false)
  }

  const handleTemplateImport = (template: any) => {
    console.log('Importing template:', template)
    setShowTemplates(false)
  }

  
  const handleUploadclassNameh4w4mr2ImportTemplate = () => {
    console.log('<Upload className="h-4 w-4 mr-2" />
                Import Template clicked');
    // TODO: Implement <Upload className="h-4 w-4 mr-2" />
                Import Template functionality
  };
return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                <Upload className="h-8 w-8 text-indigo-600" />
                Bulk Operations
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                📊 Financial Management &gt; ⚙️ Settings &gt; 📤 Bulk Operations
              </p>
            </div>
            <div className="flex gap-2 items-center">
              <Button variant="outline" onClick={() => setShowTemplates(true)}>
                <FolderOpen className="h-4 w-4 mr-2" />
                Templates
              </Button>
              <Button className="bg-indigo-600 hover:bg-indigo-700 text-white">
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
            </div>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="import">Import Accounts</TabsTrigger>
            <TabsTrigger value="export">Export Accounts</TabsTrigger>
            <TabsTrigger value="management">Bulk Management</TabsTrigger>
            <TabsTrigger value="history">History</TabsTrigger>
          </TabsList>

          {/* Import Tab */}
          <TabsContent value="import" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Upload className="h-5 w-5 text-green-600" />
                  Import Accounts
                </CardTitle>
                <CardDescription>
                  Import accounts from Excel, CSV, or JSON files
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <Label htmlFor="importType">Import Type</Label>
                    <Select value={importData.importType} onValueChange={(value) => setImportData({...importData, importType: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Excel">Excel File</SelectItem>
                        <SelectItem value="CSV">CSV File</SelectItem>
                        <SelectItem value="JSON">JSON File</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                <div>
                    <Label htmlFor="file">File</Label>
                    <div className="flex gap-2">
                        <Input
                        id="file"
                          type="file"
                        accept=".xlsx,.csv,.json"
                        onChange={(e) => setImportData({...importData, file: e.target.files?.[0]})}
                      />
                      <Button variant="outline">
                        <FolderOpen className="h-4 w-4 mr-1" />
                        Browse
                      </Button>
                    </div>
                  </div>
                </div>

                    <div className="space-y-4">
                  <h4 className="font-semibold">Import Options</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="createNew" 
                        checked={importData.createNew}
                        onCheckedChange={(checked) => setImportData({...importData, createNew: checked as boolean})}
                      />
                      <Label htmlFor="createNew">Create new accounts</Label>
                          </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="updateExisting" 
                        checked={importData.updateExisting}
                        onCheckedChange={(checked) => setImportData({...importData, updateExisting: checked as boolean})}
                      />
                      <Label htmlFor="updateExisting">Update existing accounts</Label>
                        </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="skipDuplicates" 
                        checked={importData.skipDuplicates}
                        onCheckedChange={(checked) => setImportData({...importData, skipDuplicates: checked as boolean})}
                      />
                      <Label htmlFor="skipDuplicates">Skip duplicate accounts</Label>
                          </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="validateData" 
                        checked={importData.validateData}
                        onCheckedChange={(checked) => setImportData({...importData, validateData: checked as boolean})}
                      />
                      <Label htmlFor="validateData">Validate data before import</Label>
                    </div>
                  </div>
                    </div>

                <div className="space-y-4">
                  <h4 className="font-semibold">Field Mapping</h4>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-3 px-4 font-semibold">Excel Column</th>
                          <th className="text-left py-3 px-4 font-semibold">Chart of Accounts Field</th>
                          <th className="text-left py-3 px-4 font-semibold">Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-b">
                          <td className="py-3 px-4 font-mono">A (Code)</td>
                          <td className="py-3 px-4">Account Code</td>
                          <td className="py-3 px-4">
                            <Badge className="bg-green-100 text-green-800">Mapped</Badge>
                          </td>
                        </tr>
                        <tr className="border-b">
                          <td className="py-3 px-4 font-mono">B (Name)</td>
                          <td className="py-3 px-4">Account Name</td>
                          <td className="py-3 px-4">
                            <Badge className="bg-green-100 text-green-800">Mapped</Badge>
                          </td>
                        </tr>
                        <tr className="border-b">
                          <td className="py-3 px-4 font-mono">C (Type)</td>
                          <td className="py-3 px-4">Account Type</td>
                          <td className="py-3 px-4">
                            <Badge className="bg-green-100 text-green-800">Mapped</Badge>
                          </td>
                        </tr>
                        <tr className="border-b">
                          <td className="py-3 px-4 font-mono">D (Parent)</td>
                          <td className="py-3 px-4">Parent Account</td>
                          <td className="py-3 px-4">
                            <Badge className="bg-green-100 text-green-800">Mapped</Badge>
                          </td>
                        </tr>
                        <tr className="border-b">
                          <td className="py-3 px-4 font-mono">E (Balance)</td>
                          <td className="py-3 px-4">Opening Balance</td>
                          <td className="py-3 px-4">
                            <Badge className="bg-green-100 text-green-800">Mapped</Badge>
                          </td>
                        </tr>
                        <tr className="border-b">
                          <td className="py-3 px-4 font-mono">F (GST)</td>
                          <td className="py-3 px-4">GST Applicable</td>
                          <td className="py-3 px-4">
                            <Badge className="bg-green-100 text-green-800">Mapped</Badge>
                          </td>
                        </tr>
                        <tr className="border-b">
                          <td className="py-3 px-4 font-mono">G (Rate)</td>
                          <td className="py-3 px-4">GST Rate</td>
                          <td className="py-3 px-4">
                            <Badge className="bg-green-100 text-green-800">Mapped</Badge>
                          </td>
                        </tr>
                        <tr className="border-b">
                          <td className="py-3 px-4 font-mono">H (HSN)</td>
                          <td className="py-3 px-4">HSN Code</td>
                          <td className="py-3 px-4">
                            <Badge className="bg-green-100 text-green-800">Mapped</Badge>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="flex justify-end gap-4 items-center">
              <Button variant="outline">
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Preview Import
                  </Button>
                  <Button onClick={handleImport}>
                    <Upload className="h-4 w-4 mr-2" />
                    Start Import
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Export Tab */}
          <TabsContent value="export" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Download className="h-5 w-5 text-blue-600" />
                  Export Accounts
                </CardTitle>
                <CardDescription>
                  Export accounts to Excel, PDF, CSV, or JSON format
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="exportFormat">Export Format</Label>
                    <Select value={exportData.exportFormat} onValueChange={(value) => setExportData({...exportData, exportFormat: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Excel">Excel (.xlsx)</SelectItem>
                        <SelectItem value="PDF">PDF (.pdf)</SelectItem>
                        <SelectItem value="CSV">CSV (.csv)</SelectItem>
                        <SelectItem value="JSON">JSON (.json)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="accountType">Account Type</Label>
                    <Select value={exportData.accountType} onValueChange={(value) => setExportData({...exportData, accountType: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="All">All Types</SelectItem>
                        <SelectItem value="Assets">Assets</SelectItem>
                        <SelectItem value="Liabilities">Liabilities</SelectItem>
                        <SelectItem value="Equity">Equity</SelectItem>
                        <SelectItem value="Revenue">Revenue</SelectItem>
                        <SelectItem value="Expenses">Expenses</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="accountStatus">Account Status</Label>
                    <Select value={exportData.accountStatus} onValueChange={(value) => setExportData({...exportData, accountStatus: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="All">All Status</SelectItem>
                        <SelectItem value="Active">Active</SelectItem>
                        <SelectItem value="Inactive">Inactive</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="dateRange">Date Range</Label>
                    <Select value={exportData.dateRange} onValueChange={(value) => setExportData({...exportData, dateRange: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="All">All Dates</SelectItem>
                        <SelectItem value="Created">Created Date</SelectItem>
                        <SelectItem value="Modified">Modified Date</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h4 className="font-semibold">Export Options</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="includeHierarchy" 
                        checked={exportData.includeHierarchy}
                        onCheckedChange={(checked) => setExportData({...exportData, includeHierarchy: checked as boolean})}
                      />
                      <Label htmlFor="includeHierarchy">Include account hierarchy</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="includeBalances" 
                        checked={exportData.includeBalances}
                        onCheckedChange={(checked) => setExportData({...exportData, includeBalances: checked as boolean})}
                      />
                      <Label htmlFor="includeBalances">Include opening balances</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="includeGST" 
                        checked={exportData.includeGST}
                        onCheckedChange={(checked) => setExportData({...exportData, includeGST: checked as boolean})}
                      />
                      <Label htmlFor="includeGST">Include GST information</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="includeDescriptions" 
                        checked={exportData.includeDescriptions}
                        onCheckedChange={(checked) => setExportData({...exportData, includeDescriptions: checked as boolean})}
                      />
                      <Label htmlFor="includeDescriptions">Include account descriptions</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="includeTransactions" 
                        checked={exportData.includeTransactions}
                        onCheckedChange={(checked) => setExportData({...exportData, includeTransactions: checked as boolean})}
                      />
                      <Label htmlFor="includeTransactions">Include transaction history</Label>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end gap-4 items-center">
              <Button variant="outline">
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Preview Export
                  </Button>
                  <Button onClick={handleExport}>
                    <Download className="h-4 w-4 mr-2" />
                    Export Now
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Bulk Management Tab */}
          <TabsContent value="management" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5 text-purple-600" />
                  Bulk Account Management
                </CardTitle>
                <CardDescription>
                  Perform bulk operations on selected accounts
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <h4 className="font-semibold">Bulk Actions</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                      <Label htmlFor="selectedAccounts">Select Accounts</Label>
                      <Select value={bulkActions.selectedAccounts.length.toString()} onValueChange={(value) => setBulkActions({...bulkActions, selectedAccounts: []})}>
                    <SelectTrigger>
                          <SelectValue placeholder="All Active Accounts" />
                    </SelectTrigger>
                    <SelectContent>
                          <SelectItem value="all">All Active Accounts</SelectItem>
                          <SelectItem value="selected">Selected Accounts</SelectItem>
                          <SelectItem value="filtered">Filtered Accounts</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                      <Label htmlFor="action">Bulk Action</Label>
                      <Select value={bulkActions.action} onValueChange={(value) => setBulkActions({...bulkActions, action: value})}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select action" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="activate">Activate Selected Accounts</SelectItem>
                          <SelectItem value="deactivate">Deactivate Selected Accounts</SelectItem>
                          <SelectItem value="delete">Delete Selected Accounts</SelectItem>
                          <SelectItem value="updateProperties">Update Account Properties</SelectItem>
                          <SelectItem value="updateGST">Update GST Settings</SelectItem>
                          <SelectItem value="updateParent">Update Parent Account</SelectItem>
                          <SelectItem value="updateType">Update Account Type</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  
                  {bulkActions.action && (
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="newValue">New Value</Label>
                        <Input
                          id="newValue"
                          value={bulkActions.newValue}
                          onChange={(e) => setBulkActions({...bulkActions, newValue: e.target.value})}
                          placeholder="Enter new value"
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label>Update Options</Label>
                        <div className="space-y-2">
                          <div className="flex items-center space-x-2">
                            <Checkbox 
                              id="updateAll" 
                              checked={bulkActions.updateAll}
                              onCheckedChange={(checked) => setBulkActions({...bulkActions, updateAll: checked as boolean})}
                            />
                            <Label htmlFor="updateAll">Update all selected accounts</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                          <Checkbox 
                              id="updateOnlyCurrent" 
                              checked={bulkActions.updateOnlyCurrent}
                              onCheckedChange={(checked) => setBulkActions({...bulkActions, updateOnlyCurrent: checked as boolean})}
                            />
                            <Label htmlFor="updateOnlyCurrent">Update only accounts with current value</Label>
                            </div>
                          <div className="flex items-center space-x-2">
                            <Checkbox 
                              id="updateOnlyEmpty" 
                              checked={bulkActions.updateOnlyEmpty}
                              onCheckedChange={(checked) => setBulkActions({...bulkActions, updateOnlyEmpty: checked as boolean})}
                            />
                            <Label htmlFor="updateOnlyEmpty">Update only accounts without current value</Label>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold">Selected Accounts ({selectedAccounts.filter(a => a.selected).length} accounts selected)</h4>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-3 px-4 font-semibold">
                            <Checkbox 
                              checked={selectedAccounts.every(a => a.selected)}
                              onCheckedChange={(checked) => {
                                setSelectedAccounts(selectedAccounts.map(a => ({...a, selected: checked as boolean})))
                              }}
                            />
                          </th>
                          <th className="text-left py-3 px-4 font-semibold">Account Code</th>
                          <th className="text-left py-3 px-4 font-semibold">Account Name</th>
                          <th className="text-left py-3 px-4 font-semibold">Type</th>
                          <th className="text-left py-3 px-4 font-semibold">Status</th>
                          <th className="text-left py-3 px-4 font-semibold">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {selectedAccounts.map((account, index) => (
                          <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                            <td className="py-3 px-4">
                              <Checkbox 
                                checked={account.selected}
                                onCheckedChange={(checked) => {
                                  setSelectedAccounts(selectedAccounts.map((a, i) => 
                                    i === index ? {...a, selected: checked as boolean} : a
                                  ))
                                }}
                              />
                            </td>
                            <td className="py-3 px-4 font-mono">{account.code}</td>
                            <td className="py-3 px-4">{account.name}</td>
                            <td className="py-3 px-4">
                              <span className={`font-medium ${getAccountTypeColor(account.type)}`}>
                                {account.type}
                              </span>
                            </td>
                            <td className="py-3 px-4">
                              <Badge className="bg-green-100 text-green-800">Active</Badge>
                            </td>
                            <td className="py-3 px-4">
                              <div className="flex gap-2 items-center">
              <Button variant="ghost" size="sm">
                                  <Edit className="h-4 w-4" />
                                </Button>
                                <Button variant="ghost" size="sm" className="text-red-600">
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold">Bulk Operation Summary</h4>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">
                        {selectedAccounts.length}
                      </div>
                      <div className="text-sm text-gray-600">Total Accounts</div>
                    </div>
                    <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">
                        {selectedAccounts.filter(a => a.selected).length}
                      </div>
                      <div className="text-sm text-gray-600">Selected Accounts</div>
                    </div>
                    <div className="text-center p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-purple-600">
                        {selectedAccounts.filter(a => a.selected).length}
                  </div>
                      <div className="text-sm text-gray-600">Accounts to be Updated</div>
                    </div>
                    <div className="text-center p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-orange-600">
                        2-3 min
                      </div>
                      <div className="text-sm text-gray-600">Estimated Time</div>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end gap-4 items-center">
              <Button variant="outline">
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Preview Changes
                  </Button>
                  <Button onClick={handleBulkAction}>
                    <Settings className="h-4 w-4 mr-2" />
                    Start Bulk Update
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* History Tab */}
          <TabsContent value="history" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-gray-500" />
                  Import/Export History
                </CardTitle>
                <CardDescription>
                  View history of all import and export operations
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-semibold">Date/Time</th>
                        <th className="text-left py-3 px-4 font-semibold">Operation</th>
                        <th className="text-left py-3 px-4 font-semibold">File Name</th>
                        <th className="text-left py-3 px-4 font-semibold">Records</th>
                        <th className="text-left py-3 px-4 font-semibold">Status</th>
                        <th className="text-left py-3 px-4 font-semibold">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {importHistory.map((item, index) => (
                        <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                          <td className="py-3 px-4 font-mono text-sm">{item.date}</td>
                          <td className="py-3 px-4">
                            <Badge className={item.operation === 'Import' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'}>
                              {item.operation}
                            </Badge>
                          </td>
                          <td className="py-3 px-4 font-mono">{item.fileName}</td>
                          <td className="py-3 px-4">{item.records}</td>
                          <td className="py-3 px-4">{getStatusBadge(item.status)}</td>
                          <td className="py-3 px-4">
                            <div className="flex gap-2 items-center">
              <Button variant="ghost" size="sm">
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm">
                                <Download className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm" className="text-red-600">
                                <Trash2 className="h-4 w-4" />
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
          </TabsContent>
        </Tabs>

        {/* Templates Dialog */}
        <Dialog open={showTemplates} onOpenChange={setShowTemplates}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <FolderOpen className="h-5 w-5 text-blue-600" />
                Account Templates
              </DialogTitle>
              <DialogDescription>
                Choose from pre-built chart of accounts templates for different industries
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="templateFilter">Template</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="All Templates" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Templates</SelectItem>
                      <SelectItem value="manufacturing">Manufacturing</SelectItem>
                      <SelectItem value="trading">Trading</SelectItem>
                      <SelectItem value="service">Service</SelectItem>
                      <SelectItem value="retail">Retail</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="industryFilter">Industry</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="All Industries" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Industries</SelectItem>
                      <SelectItem value="it">IT</SelectItem>
                      <SelectItem value="healthcare">Healthcare</SelectItem>
                      <SelectItem value="finance">Finance</SelectItem>
                      <SelectItem value="manufacturing">Manufacturing</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="sizeFilter">Size</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="All Sizes" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Sizes</SelectItem>
                      <SelectItem value="small">Small</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="large">Large</SelectItem>
                      <SelectItem value="enterprise">Enterprise</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {templates.map((template, index) => (
                  <Card key={index} className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => handleTemplateImport(template)}>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold text-gray-900 dark:text-white">{template.name}</h3>
                        <Badge variant="outline">{template.size}</Badge>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{template.description}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Building className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-600">{template.industry}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <FileText className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-600">{template.accounts} accounts</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowTemplates(false)}>
                Cancel
              </Button>
              <Button onClick={handleUploadclassNameh4w4mr2ImportTemplate}>
                <Upload className="h-4 w-4 mr-2" />
                Import Template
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
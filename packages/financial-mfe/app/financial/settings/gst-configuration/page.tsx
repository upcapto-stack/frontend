'use client'

import { useState } from 'react'
import { 
  Percent, 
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
  Upload,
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
  HelpCircle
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
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'

export default function GSTConfiguration() {
  const [gstSettings, setGSTSettings] = useState({
    gstNumber: '29ABCDE1234F1Z5',
    companyName: 'ABC Manufacturing Ltd.',
    gstRegistrationDate: '2017-07-01',
    gstStatus: 'Active',
    returnFilingFrequency: 'Monthly',
    returnFilingDueDate: '20th of next month',
    defaultCGST: 9,
    defaultSGST: 9,
    defaultIGST: 18,
    defaultUTGST: 9
  })

  const [gstRates, setGSTRates] = useState([
    { rate: 0, cgst: 0, sgst: 0, igst: 0, utgst: 0, description: 'Exempt Items', status: 'Active' },
    { rate: 5, cgst: 2.5, sgst: 2.5, igst: 5, utgst: 2.5, description: 'Essential Items', status: 'Active' },
    { rate: 12, cgst: 6, sgst: 6, igst: 12, utgst: 6, description: 'Standard Items', status: 'Active' },
    { rate: 18, cgst: 9, sgst: 9, igst: 18, utgst: 9, description: 'Standard Items', status: 'Active' },
    { rate: 28, cgst: 14, sgst: 14, igst: 28, utgst: 14, description: 'Luxury Items', status: 'Active' }
  ])

  const [hsnCodes, setHSNCodes] = useState([
    { code: '9987', description: 'Business Support Services', gstRate: 18, status: 'Active' },
    { code: '9986', description: 'Other Professional Services', gstRate: 18, status: 'Active' },
    { code: '9985', description: 'Legal Services', gstRate: 18, status: 'Active' },
    { code: '9984', description: 'Accounting Services', gstRate: 18, status: 'Active' },
    { code: '9983', description: 'Management Consulting', gstRate: 18, status: 'Active' },
    { code: '9982', description: 'Engineering Services', gstRate: 18, status: 'Active' },
    { code: '9981', description: 'IT Services', gstRate: 18, status: 'Active' },
    { code: '9980', description: 'Other Services', gstRate: 18, status: 'Active' }
  ])

  const [accountMapping, setAccountMapping] = useState([
    { code: '1001', name: 'Cash in Hand', gstApplicable: false, gstRate: 0, hsnCode: '' },
    { code: '1002', name: 'HDFC Bank', gstApplicable: false, gstRate: 0, hsnCode: '' },
    { code: '1010', name: 'Inventory', gstApplicable: true, gstRate: 18, hsnCode: '9987' },
    { code: '1020', name: 'Accounts Receivable', gstApplicable: true, gstRate: 18, hsnCode: '9987' },
    { code: '2001', name: 'Accounts Payable', gstApplicable: true, gstRate: 18, hsnCode: '9987' },
    { code: '4001', name: 'Sales Revenue', gstApplicable: true, gstRate: 18, hsnCode: '9987' },
    { code: '4002', name: 'Service Revenue', gstApplicable: true, gstRate: 18, hsnCode: '9986' },
    { code: '5001', name: 'Operating Expenses', gstApplicable: true, gstRate: 18, hsnCode: '9987' },
    { code: '5002', name: 'Administrative', gstApplicable: true, gstRate: 18, hsnCode: '9987' },
    { code: '5003', name: 'Selling & Marketing', gstApplicable: true, gstRate: 18, hsnCode: '9987' }
  ])

  const [showAddRate, setShowAddRate] = useState(false)
  const [showEditRate, setShowEditRate] = useState(false)
  const [showAddHSN, setShowAddHSN] = useState(false)
  const [showEditHSN, setShowEditHSN] = useState(false)
  const [showBulkConfig, setShowBulkConfig] = useState(false)
  const [showEditAccount, setShowEditAccount] = useState(false)
  const [editingRateIndex, setEditingRateIndex] = useState<number | null>(null)
  const [editingHSNIndex, setEditingHSNIndex] = useState<number | null>(null)
  const [editingAccountIndex, setEditingAccountIndex] = useState<number | null>(null)

  const [newRate, setNewRate] = useState({
    rate: 0,
    cgst: 0,
    sgst: 0,
    igst: 0,
    utgst: 0,
    description: '',
    status: 'Active'
  })

  const [newHSN, setNewHSN] = useState({
    code: '',
    description: '',
    gstRate: 18,
    status: 'Active'
  })

  const [bulkConfig, setBulkConfig] = useState({
    defaultGSTRate: 18,
    defaultHSNCode: '9987',
    applyToSales: true,
    applyToPurchase: true,
    applyToExpenses: true,
    applyToAssets: false
  })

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
      case 'Active':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Active</Badge>
      case 'Inactive':
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200">Inactive</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const handleRefresh = () => {
    window.location.reload()
  }

  const handleSaveConfiguration = () => {
    // Save all GST configuration
    console.log('Saving GST configuration:', { gstSettings, gstRates, hsnCodes, accountMapping })
    alert('GST Configuration saved successfully!')
  }

  const handleAddRate = (e: React.FormEvent) => {
    e.preventDefault()
    setGSTRates([...gstRates, { ...newRate }])
    setNewRate({
      rate: 0,
      cgst: 0,
      sgst: 0,
      igst: 0,
      utgst: 0,
      description: '',
      status: 'Active'
    })
    setShowAddRate(false)
  }

  const handleEditRate = (index: number) => {
    setEditingRateIndex(index)
    setNewRate({ ...gstRates[index] })
    setShowEditRate(true)
  }

  const handleUpdateRate = (e: React.FormEvent) => {
    e.preventDefault()
    if (editingRateIndex !== null) {
      const updatedRates = [...gstRates]
      updatedRates[editingRateIndex] = { ...newRate }
      setGSTRates(updatedRates)
      setShowEditRate(false)
      setEditingRateIndex(null)
      setNewRate({
        rate: 0,
        cgst: 0,
        sgst: 0,
        igst: 0,
        utgst: 0,
        description: '',
        status: 'Active'
      })
    }
  }

  const handleDeleteRate = (index: number) => {
    if (confirm('Are you sure you want to delete this GST rate?')) {
      setGSTRates(gstRates.filter((_, i) => i !== index))
    }
  }

  const handleAddHSN = (e: React.FormEvent) => {
    e.preventDefault()
    setHSNCodes([...hsnCodes, { ...newHSN }])
    setNewHSN({
      code: '',
      description: '',
      gstRate: 18,
      status: 'Active'
    })
    setShowAddHSN(false)
  }

  const handleEditHSN = (index: number) => {
    setEditingHSNIndex(index)
    setNewHSN({ ...hsnCodes[index] })
    setShowEditHSN(true)
  }

  const handleUpdateHSN = (e: React.FormEvent) => {
    e.preventDefault()
    if (editingHSNIndex !== null) {
      const updatedHSN = [...hsnCodes]
      updatedHSN[editingHSNIndex] = { ...newHSN }
      setHSNCodes(updatedHSN)
      setShowEditHSN(false)
      setEditingHSNIndex(null)
      setNewHSN({
        code: '',
        description: '',
        gstRate: 18,
        status: 'Active'
      })
    }
  }

  const handleDeleteHSN = (index: number) => {
    if (confirm('Are you sure you want to delete this HSN code?')) {
      setHSNCodes(hsnCodes.filter((_, i) => i !== index))
    }
  }

  const handleBulkConfig = (e: React.FormEvent) => {
    e.preventDefault()
    // Apply bulk configuration to accounts
    const updatedAccounts = accountMapping.map(account => {
      if (
        (bulkConfig.applyToSales && account.name.toLowerCase().includes('sales')) ||
        (bulkConfig.applyToPurchase && account.name.toLowerCase().includes('purchase')) ||
        (bulkConfig.applyToExpenses && account.name.toLowerCase().includes('expense')) ||
        (bulkConfig.applyToAssets && account.name.toLowerCase().includes('asset'))
      ) {
        return {
          ...account,
          gstRate: bulkConfig.defaultGSTRate,
          hsnCode: bulkConfig.defaultHSNCode,
          gstApplicable: true
        }
      }
      return account
    })
    setAccountMapping(updatedAccounts)
    alert('Bulk configuration applied successfully!')
    setShowBulkConfig(false)
  }

  const handleEditAccount = (index: number) => {
    setEditingAccountIndex(index)
    setShowEditAccount(true)
  }

  const handleUpdateAccount = (e: React.FormEvent) => {
    e.preventDefault()
    // Account update logic would go here
    setShowEditAccount(false)
    setEditingAccountIndex(null)
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                <Percent className="h-8 w-8 text-orange-600 dark:text-orange-500" />
                GST Configuration
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Financial Management &gt; Settings &gt; GST Configuration
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Button 
                variant="outline" 
                onClick={handleRefresh}
                className="flex items-center gap-2 border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200"
              >
                <RefreshCw className="h-4 w-4" />
                Refresh
              </Button>
              <Button 
                onClick={handleSaveConfiguration}
                className="flex items-center gap-2 bg-orange-600 hover:bg-orange-700 dark:bg-orange-500 dark:hover:bg-orange-600 text-white"
              >
                <Save className="h-4 w-4" />
                Save Configuration
              </Button>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="settings" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="settings">GST Settings</TabsTrigger>
            <TabsTrigger value="rates">GST Rates</TabsTrigger>
            <TabsTrigger value="hsn">HSN Codes</TabsTrigger>
            <TabsTrigger value="mapping">Account Mapping</TabsTrigger>
          </TabsList>

          {/* GST Settings Tab */}
          <TabsContent value="settings" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>GST Registration Details</CardTitle>
                <CardDescription>
                  Configure your GST registration and filing settings
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="gstNumber">GST Number</Label>
                    <Input
                      id="gstNumber"
                      value={gstSettings.gstNumber}
                      onChange={(e) => setGSTSettings({ ...gstSettings, gstNumber: e.target.value })}
                      className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-700"
                    />
                  </div>
                  <div>
                    <Label htmlFor="companyName">Company Name</Label>
                    <Input
                      id="companyName"
                      value={gstSettings.companyName}
                      onChange={(e) => setGSTSettings({ ...gstSettings, companyName: e.target.value })}
                      className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-700"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="gstRegistrationDate">Registration Date</Label>
                    <Input
                      id="gstRegistrationDate"
                      type="date"
                      value={gstSettings.gstRegistrationDate}
                      onChange={(e) => setGSTSettings({ ...gstSettings, gstRegistrationDate: e.target.value })}
                      className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-700"
                    />
                  </div>
                  <div>
                    <Label htmlFor="gstStatus">GST Status</Label>
                    <Select
                      value={gstSettings.gstStatus}
                      onValueChange={(value) => setGSTSettings({ ...gstSettings, gstStatus: value })}
                    >
                      <SelectTrigger className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-700">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
                        <SelectItem value="Active" className="text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700">Active</SelectItem>
                        <SelectItem value="Inactive" className="text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700">Inactive</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="returnFilingFrequency">Return Filing Frequency</Label>
                    <Select
                      value={gstSettings.returnFilingFrequency}
                      onValueChange={(value) => setGSTSettings({ ...gstSettings, returnFilingFrequency: value })}
                    >
                      <SelectTrigger className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-700">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
                        <SelectItem value="Monthly" className="text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700">Monthly</SelectItem>
                        <SelectItem value="Quarterly" className="text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700">Quarterly</SelectItem>
                        <SelectItem value="Annually" className="text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700">Annually</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="returnFilingDueDate">Return Filing Due Date</Label>
                    <Input
                      id="returnFilingDueDate"
                      value={gstSettings.returnFilingDueDate}
                      onChange={(e) => setGSTSettings({ ...gstSettings, returnFilingDueDate: e.target.value })}
                      placeholder="e.g., 20th of next month"
                      className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-700"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-4 gap-4">
                  <div>
                    <Label htmlFor="defaultCGST">Default CGST (%)</Label>
                    <Input
                      id="defaultCGST"
                      type="number"
                      value={gstSettings.defaultCGST}
                      onChange={(e) => setGSTSettings({ ...gstSettings, defaultCGST: parseFloat(e.target.value) || 0 })}
                      className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-700"
                    />
                  </div>
                  <div>
                    <Label htmlFor="defaultSGST">Default SGST (%)</Label>
                    <Input
                      id="defaultSGST"
                      type="number"
                      value={gstSettings.defaultSGST}
                      onChange={(e) => setGSTSettings({ ...gstSettings, defaultSGST: parseFloat(e.target.value) || 0 })}
                      className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-700"
                    />
                  </div>
                  <div>
                    <Label htmlFor="defaultIGST">Default IGST (%)</Label>
                    <Input
                      id="defaultIGST"
                      type="number"
                      value={gstSettings.defaultIGST}
                      onChange={(e) => setGSTSettings({ ...gstSettings, defaultIGST: parseFloat(e.target.value) || 0 })}
                      className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-700"
                    />
                  </div>
                  <div>
                    <Label htmlFor="defaultUTGST">Default UTGST (%)</Label>
                    <Input
                      id="defaultUTGST"
                      type="number"
                      value={gstSettings.defaultUTGST}
                      onChange={(e) => setGSTSettings({ ...gstSettings, defaultUTGST: parseFloat(e.target.value) || 0 })}
                      className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-700"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* GST Rates Tab */}
          <TabsContent value="rates" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>GST Rates</CardTitle>
                    <CardDescription>
                      Manage GST rates and their components
                    </CardDescription>
                  </div>
                  <Button onClick={() => setShowAddRate(true)} className="flex items-center gap-2">
                    <Plus className="h-4 w-4" />
                    Add Rate
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {gstRates.map((rate, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                      <div className="flex-1 grid grid-cols-6 gap-4">
                        <div>
                          <p className="text-sm text-gray-500 dark:text-gray-400">Total Rate</p>
                          <p className="text-lg font-semibold text-gray-900 dark:text-white">{rate.rate}%</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-500 dark:text-gray-400">CGST</p>
                          <p className="text-lg font-semibold text-gray-900 dark:text-white">{rate.cgst}%</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-500 dark:text-gray-400">SGST</p>
                          <p className="text-lg font-semibold text-gray-900 dark:text-white">{rate.sgst}%</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-500 dark:text-gray-400">IGST</p>
                          <p className="text-lg font-semibold text-gray-900 dark:text-white">{rate.igst}%</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-500 dark:text-gray-400">UTGST</p>
                          <p className="text-lg font-semibold text-gray-900 dark:text-white">{rate.utgst}%</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-500 dark:text-gray-400">Description</p>
                          <p className="text-sm font-medium text-gray-900 dark:text-white">{rate.description}</p>
                          <div className="mt-1">{getStatusBadge(rate.status)}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => handleEditRate(index)}
                          className="hover:bg-blue-50 dark:hover:bg-blue-900/20 text-gray-700 dark:text-gray-300"
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => handleDeleteRate(index)}
                          className="hover:bg-red-50 dark:hover:bg-red-900/20 text-red-600 dark:text-red-400"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* HSN Codes Tab */}
          <TabsContent value="hsn" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>HSN Codes</CardTitle>
                    <CardDescription>
                      Manage HSN codes and their GST rates
                    </CardDescription>
                  </div>
                  <Button onClick={() => setShowAddHSN(true)} className="flex items-center gap-2">
                    <Plus className="h-4 w-4" />
                    Add HSN Code
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {hsnCodes.map((hsn, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                      <div className="flex-1 grid grid-cols-3 gap-4">
                        <div>
                          <p className="text-sm text-gray-500 dark:text-gray-400">HSN Code</p>
                          <p className="text-lg font-semibold text-gray-900 dark:text-white">{hsn.code}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-500 dark:text-gray-400">Description</p>
                          <p className="text-sm font-medium text-gray-900 dark:text-white">{hsn.description}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-500 dark:text-gray-400">GST Rate</p>
                          <p className="text-lg font-semibold text-gray-900 dark:text-white">{hsn.gstRate}%</p>
                          <div className="mt-1">{getStatusBadge(hsn.status)}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => handleEditHSN(index)}
                          className="hover:bg-blue-50 dark:hover:bg-blue-900/20 text-gray-700 dark:text-gray-300"
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => handleDeleteHSN(index)}
                          className="hover:bg-red-50 dark:hover:bg-red-900/20 text-red-600 dark:text-red-400"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Account Mapping Tab */}
          <TabsContent value="mapping" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Account Mapping</CardTitle>
                    <CardDescription>
                      Map accounts with GST settings
                    </CardDescription>
                  </div>
                  <Button onClick={() => setShowBulkConfig(true)} className="flex items-center gap-2">
                    <Settings className="h-4 w-4" />
                    Bulk Configuration
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {accountMapping.map((account, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                      <div className="flex-1 grid grid-cols-5 gap-4">
                        <div>
                          <p className="text-sm text-gray-500 dark:text-gray-400">Account Code</p>
                          <p className="text-sm font-semibold text-gray-900 dark:text-white">{account.code}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-500 dark:text-gray-400">Account Name</p>
                          <p className="text-sm font-medium text-gray-900 dark:text-white">{account.name}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-500 dark:text-gray-400">GST Applicable</p>
                          <div className="mt-1">
                            {account.gstApplicable ? (
                              <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Yes</Badge>
                            ) : (
                              <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200">No</Badge>
                            )}
                          </div>
                        </div>
                        <div>
                          <p className="text-sm text-gray-500 dark:text-gray-400">GST Rate</p>
                          <p className="text-sm font-semibold text-gray-900 dark:text-white">{account.gstRate}%</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-500 dark:text-gray-400">HSN Code</p>
                          <p className="text-sm font-semibold text-gray-900 dark:text-white">{account.hsnCode || '-'}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => handleEditAccount(index)}
                          className="hover:bg-blue-50 dark:hover:bg-blue-900/20 text-gray-700 dark:text-gray-300"
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Add Rate Dialog */}
        <Dialog open={showAddRate} onOpenChange={setShowAddRate}>
          <DialogContent className="max-w-2xl bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
            <DialogHeader>
              <DialogTitle className="text-gray-900 dark:text-white flex items-center gap-2">
                <Plus className="h-5 w-5 text-orange-600 dark:text-orange-400" />
                Add GST Rate
              </DialogTitle>
              <DialogDescription className="text-gray-600 dark:text-gray-400">
                Add a new GST rate configuration
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleAddRate} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="rate" className="text-gray-700 dark:text-gray-300">Total Rate (%) *</Label>
                  <Input
                    id="rate"
                    type="number"
                    value={newRate.rate}
                    onChange={(e) => {
                      const rate = parseFloat(e.target.value) || 0
                      setNewRate({
                        ...newRate,
                        rate,
                        cgst: rate / 2,
                        sgst: rate / 2,
                        igst: rate,
                        utgst: rate / 2
                      })
                    }}
                    required
                    className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-700"
                  />
                </div>
                <div>
                  <Label htmlFor="status" className="text-gray-700 dark:text-gray-300">Status *</Label>
                  <Select
                    value={newRate.status}
                    onValueChange={(value) => setNewRate({ ...newRate, status: value })}
                  >
                    <SelectTrigger className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-700">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
                      <SelectItem value="Active" className="text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700">Active</SelectItem>
                      <SelectItem value="Inactive" className="text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700">Inactive</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-4 gap-4">
                <div>
                  <Label htmlFor="cgst" className="text-gray-700 dark:text-gray-300">CGST (%)</Label>
                  <Input
                    id="cgst"
                    type="number"
                    value={newRate.cgst}
                    onChange={(e) => setNewRate({ ...newRate, cgst: parseFloat(e.target.value) || 0 })}
                    className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-700"
                  />
                </div>
                <div>
                  <Label htmlFor="sgst" className="text-gray-700 dark:text-gray-300">SGST (%)</Label>
                  <Input
                    id="sgst"
                    type="number"
                    value={newRate.sgst}
                    onChange={(e) => setNewRate({ ...newRate, sgst: parseFloat(e.target.value) || 0 })}
                    className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-700"
                  />
                </div>
                <div>
                  <Label htmlFor="igst" className="text-gray-700 dark:text-gray-300">IGST (%)</Label>
                  <Input
                    id="igst"
                    type="number"
                    value={newRate.igst}
                    onChange={(e) => setNewRate({ ...newRate, igst: parseFloat(e.target.value) || 0 })}
                    className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-700"
                  />
                </div>
                <div>
                  <Label htmlFor="utgst" className="text-gray-700 dark:text-gray-300">UTGST (%)</Label>
                  <Input
                    id="utgst"
                    type="number"
                    value={newRate.utgst}
                    onChange={(e) => setNewRate({ ...newRate, utgst: parseFloat(e.target.value) || 0 })}
                    className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-700"
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="description" className="text-gray-700 dark:text-gray-300">Description</Label>
                <Input
                  id="description"
                  value={newRate.description}
                  onChange={(e) => setNewRate({ ...newRate, description: e.target.value })}
                  placeholder="e.g., Standard Items"
                  className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-700"
                />
              </div>
              <DialogFooter className="border-t border-gray-200 dark:border-gray-800 pt-4">
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={() => setShowAddRate(false)}
                  className="border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700"
                >
                  Cancel
                </Button>
                <Button 
                  type="submit"
                  className="bg-orange-600 hover:bg-orange-700 dark:bg-orange-500 dark:hover:bg-orange-600 text-white"
                >
                  Add Rate
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>

        {/* Edit Rate Dialog */}
        <Dialog open={showEditRate} onOpenChange={setShowEditRate}>
          <DialogContent className="max-w-2xl bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
            <DialogHeader>
              <DialogTitle className="text-gray-900 dark:text-white flex items-center gap-2">
                <Edit className="h-5 w-5 text-orange-600 dark:text-orange-400" />
                Edit GST Rate
              </DialogTitle>
              <DialogDescription className="text-gray-600 dark:text-gray-400">
                Update GST rate configuration
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleUpdateRate} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="edit-rate" className="text-gray-700 dark:text-gray-300">Total Rate (%) *</Label>
                  <Input
                    id="edit-rate"
                    type="number"
                    value={newRate.rate}
                    onChange={(e) => {
                      const rate = parseFloat(e.target.value) || 0
                      setNewRate({
                        ...newRate,
                        rate,
                        cgst: rate / 2,
                        sgst: rate / 2,
                        igst: rate,
                        utgst: rate / 2
                      })
                    }}
                    required
                    className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-700"
                  />
                </div>
                <div>
                  <Label htmlFor="edit-status" className="text-gray-700 dark:text-gray-300">Status *</Label>
                  <Select
                    value={newRate.status}
                    onValueChange={(value) => setNewRate({ ...newRate, status: value })}
                  >
                    <SelectTrigger className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-700">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
                      <SelectItem value="Active" className="text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700">Active</SelectItem>
                      <SelectItem value="Inactive" className="text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700">Inactive</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-4 gap-4">
                <div>
                  <Label htmlFor="edit-cgst" className="text-gray-700 dark:text-gray-300">CGST (%)</Label>
                  <Input
                    id="edit-cgst"
                    type="number"
                    value={newRate.cgst}
                    onChange={(e) => setNewRate({ ...newRate, cgst: parseFloat(e.target.value) || 0 })}
                    className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-700"
                  />
                </div>
                <div>
                  <Label htmlFor="edit-sgst" className="text-gray-700 dark:text-gray-300">SGST (%)</Label>
                  <Input
                    id="edit-sgst"
                    type="number"
                    value={newRate.sgst}
                    onChange={(e) => setNewRate({ ...newRate, sgst: parseFloat(e.target.value) || 0 })}
                    className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-700"
                  />
                </div>
                <div>
                  <Label htmlFor="edit-igst" className="text-gray-700 dark:text-gray-300">IGST (%)</Label>
                  <Input
                    id="edit-igst"
                    type="number"
                    value={newRate.igst}
                    onChange={(e) => setNewRate({ ...newRate, igst: parseFloat(e.target.value) || 0 })}
                    className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-700"
                  />
                </div>
                <div>
                  <Label htmlFor="edit-utgst" className="text-gray-700 dark:text-gray-300">UTGST (%)</Label>
                  <Input
                    id="edit-utgst"
                    type="number"
                    value={newRate.utgst}
                    onChange={(e) => setNewRate({ ...newRate, utgst: parseFloat(e.target.value) || 0 })}
                    className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-700"
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="edit-description" className="text-gray-700 dark:text-gray-300">Description</Label>
                <Input
                  id="edit-description"
                  value={newRate.description}
                  onChange={(e) => setNewRate({ ...newRate, description: e.target.value })}
                  placeholder="e.g., Standard Items"
                  className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-700"
                />
              </div>
              <DialogFooter className="border-t border-gray-200 dark:border-gray-800 pt-4">
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={() => setShowEditRate(false)}
                  className="border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700"
                >
                  Cancel
                </Button>
                <Button 
                  type="submit"
                  className="bg-orange-600 hover:bg-orange-700 dark:bg-orange-500 dark:hover:bg-orange-600 text-white"
                >
                  Update Rate
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>

        {/* Add HSN Dialog */}
        <Dialog open={showAddHSN} onOpenChange={setShowAddHSN}>
          <DialogContent className="max-w-2xl bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
            <DialogHeader>
              <DialogTitle className="text-gray-900 dark:text-white flex items-center gap-2">
                <Plus className="h-5 w-5 text-orange-600 dark:text-orange-400" />
                Add HSN Code
              </DialogTitle>
              <DialogDescription className="text-gray-600 dark:text-gray-400">
                Add a new HSN code configuration
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleAddHSN} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="hsn-code" className="text-gray-700 dark:text-gray-300">HSN Code *</Label>
                  <Input
                    id="hsn-code"
                    value={newHSN.code}
                    onChange={(e) => setNewHSN({ ...newHSN, code: e.target.value })}
                    placeholder="e.g., 9987"
                    required
                    className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-700"
                  />
                </div>
                <div>
                  <Label htmlFor="hsn-gst-rate" className="text-gray-700 dark:text-gray-300">GST Rate (%) *</Label>
                  <Input
                    id="hsn-gst-rate"
                    type="number"
                    value={newHSN.gstRate}
                    onChange={(e) => setNewHSN({ ...newHSN, gstRate: parseFloat(e.target.value) || 0 })}
                    required
                    className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-700"
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="hsn-description" className="text-gray-700 dark:text-gray-300">Description *</Label>
                <Input
                  id="hsn-description"
                  value={newHSN.description}
                  onChange={(e) => setNewHSN({ ...newHSN, description: e.target.value })}
                  placeholder="e.g., Business Support Services"
                  required
                  className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-700"
                />
              </div>
              <div>
                <Label htmlFor="hsn-status" className="text-gray-700 dark:text-gray-300">Status *</Label>
                <Select
                  value={newHSN.status}
                  onValueChange={(value) => setNewHSN({ ...newHSN, status: value })}
                >
                  <SelectTrigger className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-700">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
                    <SelectItem value="Active" className="text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700">Active</SelectItem>
                    <SelectItem value="Inactive" className="text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700">Inactive</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <DialogFooter className="border-t border-gray-200 dark:border-gray-800 pt-4">
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={() => setShowAddHSN(false)}
                  className="border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700"
                >
                  Cancel
                </Button>
                <Button 
                  type="submit"
                  className="bg-orange-600 hover:bg-orange-700 dark:bg-orange-500 dark:hover:bg-orange-600 text-white"
                >
                  Add HSN Code
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>

        {/* Edit HSN Dialog */}
        <Dialog open={showEditHSN} onOpenChange={setShowEditHSN}>
          <DialogContent className="max-w-2xl bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
            <DialogHeader>
              <DialogTitle className="text-gray-900 dark:text-white flex items-center gap-2">
                <Edit className="h-5 w-5 text-orange-600 dark:text-orange-400" />
                Edit HSN Code
              </DialogTitle>
              <DialogDescription className="text-gray-600 dark:text-gray-400">
                Update HSN code configuration
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleUpdateHSN} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="edit-hsn-code" className="text-gray-700 dark:text-gray-300">HSN Code *</Label>
                  <Input
                    id="edit-hsn-code"
                    value={newHSN.code}
                    onChange={(e) => setNewHSN({ ...newHSN, code: e.target.value })}
                    placeholder="e.g., 9987"
                    required
                    className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-700"
                  />
                </div>
                <div>
                  <Label htmlFor="edit-hsn-gst-rate" className="text-gray-700 dark:text-gray-300">GST Rate (%) *</Label>
                  <Input
                    id="edit-hsn-gst-rate"
                    type="number"
                    value={newHSN.gstRate}
                    onChange={(e) => setNewHSN({ ...newHSN, gstRate: parseFloat(e.target.value) || 0 })}
                    required
                    className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-700"
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="edit-hsn-description" className="text-gray-700 dark:text-gray-300">Description *</Label>
                <Input
                  id="edit-hsn-description"
                  value={newHSN.description}
                  onChange={(e) => setNewHSN({ ...newHSN, description: e.target.value })}
                  placeholder="e.g., Business Support Services"
                  required
                  className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-700"
                />
              </div>
              <div>
                <Label htmlFor="edit-hsn-status" className="text-gray-700 dark:text-gray-300">Status *</Label>
                <Select
                  value={newHSN.status}
                  onValueChange={(value) => setNewHSN({ ...newHSN, status: value })}
                >
                  <SelectTrigger className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-700">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
                    <SelectItem value="Active" className="text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700">Active</SelectItem>
                    <SelectItem value="Inactive" className="text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700">Inactive</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <DialogFooter className="border-t border-gray-200 dark:border-gray-800 pt-4">
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={() => setShowEditHSN(false)}
                  className="border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700"
                >
                  Cancel
                </Button>
                <Button 
                  type="submit"
                  className="bg-orange-600 hover:bg-orange-700 dark:bg-orange-500 dark:hover:bg-orange-600 text-white"
                >
                  Update HSN Code
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>

        {/* Bulk Configuration Dialog */}
        <Dialog open={showBulkConfig} onOpenChange={setShowBulkConfig}>
          <DialogContent className="max-w-2xl bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
            <DialogHeader>
              <DialogTitle className="text-gray-900 dark:text-white flex items-center gap-2">
                <Settings className="h-5 w-5 text-orange-600 dark:text-orange-400" />
                Bulk Configuration
              </DialogTitle>
              <DialogDescription className="text-gray-600 dark:text-gray-400">
                Apply GST settings to multiple accounts at once
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleBulkConfig} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="bulk-gst-rate" className="text-gray-700 dark:text-gray-300">Default GST Rate (%) *</Label>
                  <Input
                    id="bulk-gst-rate"
                    type="number"
                    value={bulkConfig.defaultGSTRate}
                    onChange={(e) => setBulkConfig({ ...bulkConfig, defaultGSTRate: parseFloat(e.target.value) || 0 })}
                    required
                    className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-700"
                  />
                </div>
                <div>
                  <Label htmlFor="bulk-hsn-code" className="text-gray-700 dark:text-gray-300">Default HSN Code *</Label>
                  <Input
                    id="bulk-hsn-code"
                    value={bulkConfig.defaultHSNCode}
                    onChange={(e) => setBulkConfig({ ...bulkConfig, defaultHSNCode: e.target.value })}
                    placeholder="e.g., 9987"
                    required
                    className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-700"
                  />
                </div>
              </div>
              <div>
                <Label className="text-gray-700 dark:text-gray-300 mb-2 block">Apply To:</Label>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="apply-sales"
                      checked={bulkConfig.applyToSales}
                      onCheckedChange={(checked) => setBulkConfig({ ...bulkConfig, applyToSales: !!checked })}
                      className="border-gray-300 dark:border-gray-700"
                    />
                    <Label htmlFor="apply-sales" className="text-gray-700 dark:text-gray-300">Sales Accounts</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="apply-purchase"
                      checked={bulkConfig.applyToPurchase}
                      onCheckedChange={(checked) => setBulkConfig({ ...bulkConfig, applyToPurchase: !!checked })}
                      className="border-gray-300 dark:border-gray-700"
                    />
                    <Label htmlFor="apply-purchase" className="text-gray-700 dark:text-gray-300">Purchase Accounts</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="apply-expenses"
                      checked={bulkConfig.applyToExpenses}
                      onCheckedChange={(checked) => setBulkConfig({ ...bulkConfig, applyToExpenses: !!checked })}
                      className="border-gray-300 dark:border-gray-700"
                    />
                    <Label htmlFor="apply-expenses" className="text-gray-700 dark:text-gray-300">Expense Accounts</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="apply-assets"
                      checked={bulkConfig.applyToAssets}
                      onCheckedChange={(checked) => setBulkConfig({ ...bulkConfig, applyToAssets: !!checked })}
                      className="border-gray-300 dark:border-gray-700"
                    />
                    <Label htmlFor="apply-assets" className="text-gray-700 dark:text-gray-300">Asset Accounts</Label>
                  </div>
                </div>
              </div>
              <DialogFooter className="border-t border-gray-200 dark:border-gray-800 pt-4">
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={() => setShowBulkConfig(false)}
                  className="border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700"
                >
                  Cancel
                </Button>
                <Button 
                  type="submit"
                  className="bg-orange-600 hover:bg-orange-700 dark:bg-orange-500 dark:hover:bg-orange-600 text-white"
                >
                  Apply Configuration
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>

        {/* Edit Account Dialog */}
        <Dialog open={showEditAccount} onOpenChange={setShowEditAccount}>
          <DialogContent className="max-w-2xl bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
            <DialogHeader>
              <DialogTitle className="text-gray-900 dark:text-white flex items-center gap-2">
                <Edit className="h-5 w-5 text-orange-600 dark:text-orange-400" />
                Edit Account Mapping
              </DialogTitle>
              <DialogDescription className="text-gray-600 dark:text-gray-400">
                Update GST settings for this account
              </DialogDescription>
            </DialogHeader>
            {editingAccountIndex !== null && (
              <form onSubmit={handleUpdateAccount} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-gray-700 dark:text-gray-300">Account Code</Label>
                    <Input
                      value={accountMapping[editingAccountIndex].code}
                      disabled
                      className="bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-700"
                    />
                  </div>
                  <div>
                    <Label className="text-gray-700 dark:text-gray-300">Account Name</Label>
                    <Input
                      value={accountMapping[editingAccountIndex].name}
                      disabled
                      className="bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-700"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-gray-700 dark:text-gray-300">GST Rate (%)</Label>
                    <Input
                      type="number"
                      defaultValue={accountMapping[editingAccountIndex].gstRate}
                      className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-700"
                    />
                  </div>
                  <div>
                    <Label className="text-gray-700 dark:text-gray-300">HSN Code</Label>
                    <Select defaultValue={accountMapping[editingAccountIndex].hsnCode || ''}>
                      <SelectTrigger className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-700">
                        <SelectValue placeholder="Select HSN Code" />
                      </SelectTrigger>
                      <SelectContent className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
                        {hsnCodes.map((hsn) => (
                          <SelectItem key={hsn.code} value={hsn.code} className="text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700">
                            {hsn.code} - {hsn.description}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <DialogFooter className="border-t border-gray-200 dark:border-gray-800 pt-4">
                  <Button 
                    type="button" 
                    variant="outline" 
                    onClick={() => setShowEditAccount(false)}
                    className="border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700"
                  >
                    Cancel
                  </Button>
                  <Button 
                    type="submit"
                    className="bg-orange-600 hover:bg-orange-700 dark:bg-orange-500 dark:hover:bg-orange-600 text-white"
                  >
                    Update Account
                  </Button>
                </DialogFooter>
              </form>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}
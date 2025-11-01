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
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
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
  const [showAddHSN, setShowAddHSN] = useState(false)
  const [showBulkConfig, setShowBulkConfig] = useState(false)
  const [showExport, setShowExport] = useState(false)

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

  const handleAddRate = () => {
    setGSTRates([...gstRates, newRate])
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

  const handleAddHSN = () => {
    setHSNCodes([...hsnCodes, newHSN])
    setNewHSN({
      code: '',
      description: '',
      gstRate: 18,
      status: 'Active'
    })
    setShowAddHSN(false)
  }

  const handleBulkConfig = () => {
    // Apply bulk configuration logic here
    console.log('Applying bulk configuration:', bulkConfig)
    setShowBulkConfig(false)
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                <Percent className="h-8 w-8 text-orange-600" />
                GST Configuration
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                📊 Financial Management &gt; ⚙️ Settings &gt; 🧾 GST Configuration
              </p>
            </div>
            <div className="flex gap-2 items-center">
              <Button variant="outline" onClick={() => setShowExport(true)}>
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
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
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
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
  const [showAddHSN, setShowAddHSN] = useState(false)
  const [showBulkConfig, setShowBulkConfig] = useState(false)
  const [showExport, setShowExport] = useState(false)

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

  const handleAddRate = () => {
    setGSTRates([...gstRates, newRate])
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

  const handleAddHSN = () => {
    setHSNCodes([...hsnCodes, newHSN])
    setNewHSN({
      code: '',
      description: '',
      gstRate: 18,
      status: 'Active'
    })
    setShowAddHSN(false)
  }

  const handleBulkConfig = () => {
    // Apply bulk configuration logic here
    console.log('Applying bulk configuration:', bulkConfig)
    setShowBulkConfig(false)
  }

  
  const handleSaveclassNameh4w4mr2SaveSettings = () => {
    console.log('<Save className="h-4 w-4 mr-2" />
                Save Settings clicked');
    // TODO: Implement <Save className="h-4 w-4 mr-2" />
                Save Settings functionality
  };
return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                <Percent className="h-8 w-8 text-orange-600" />
                GST Configuration
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                📊 Financial Management &gt; ⚙️ Settings &gt; 🧾 GST Configuration
              </p>
            </div>
            <div className="flex gap-2 items-center">
              <Button variant="outline" onClick={() => setShowExport(true)}>
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              <ButtonclassName="bg-orange-600 hover:bg-orange-700 text-white" onClick={handleSaveclassNameh4w4mr2SaveSettings}>
                <Save className="h-4 w-4 mr-2" />
                Save Settings
              </Button>
            </div>
          </div>
        </div>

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
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5 text-gray-500" />
                  GST Settings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="gstNumber">GST Registration Number</Label>
                    <Input
                      id="gstNumber"
                      value={gstSettings.gstNumber}
                      onChange={(e) => setGSTSettings({...gstSettings, gstNumber: e.target.value})}
                    />
                  </div>
                  <div>
                    <Label htmlFor="companyName">Company Name</Label>
                    <Input
                      id="companyName"
                      value={gstSettings.companyName}
                      onChange={(e) => setGSTSettings({...gstSettings, companyName: e.target.value})}
                    />
                  </div>
                  <div>
                    <Label htmlFor="gstRegistrationDate">GST Registration Date</Label>
                    <Input
                      id="gstRegistrationDate"
                      type="date"
                      value={gstSettings.gstRegistrationDate}
                      onChange={(e) => setGSTSettings({...gstSettings, gstRegistrationDate: e.target.value})}
                    />
                  </div>
                  <div>
                    <Label htmlFor="gstStatus">GST Status</Label>
                    <Select value={gstSettings.gstStatus} onValueChange={(value) => setGSTSettings({...gstSettings, gstStatus: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Active">Active</SelectItem>
                        <SelectItem value="Inactive">Inactive</SelectItem>
                        <SelectItem value="Suspended">Suspended</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="returnFilingFrequency">Return Filing Frequency</Label>
                    <Select value={gstSettings.returnFilingFrequency} onValueChange={(value) => setGSTSettings({...gstSettings, returnFilingFrequency: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Monthly">Monthly</SelectItem>
                        <SelectItem value="Quarterly">Quarterly</SelectItem>
                        <SelectItem value="Annually">Annually</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="returnFilingDueDate">Return Filing Due Date</Label>
                    <Input
                      id="returnFilingDueDate"
                      value={gstSettings.returnFilingDueDate}
                      onChange={(e) => setGSTSettings({...gstSettings, returnFilingDueDate: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold">Default GST Rates</h4>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div>
                      <Label htmlFor="defaultCGST">CGST (%)</Label>
                      <Input
                        id="defaultCGST"
                        type="number"
                        value={gstSettings.defaultCGST}
                        onChange={(e) => setGSTSettings({...gstSettings, defaultCGST: parseFloat(e.target.value)})}
                      />
                    </div>
                    <div>
                      <Label htmlFor="defaultSGST">SGST (%)</Label>
                      <Input
                        id="defaultSGST"
                        type="number"
                        value={gstSettings.defaultSGST}
                        onChange={(e) => setGSTSettings({...gstSettings, defaultSGST: parseFloat(e.target.value)})}
                      />
                    </div>
                    <div>
                      <Label htmlFor="defaultIGST">IGST (%)</Label>
                      <Input
                        id="defaultIGST"
                        type="number"
                        value={gstSettings.defaultIGST}
                        onChange={(e) => setGSTSettings({...gstSettings, defaultIGST: parseFloat(e.target.value)})}
                      />
                    </div>
                    <div>
                      <Label htmlFor="defaultUTGST">UTGST (%)</Label>
                      <Input
                        id="defaultUTGST"
                        type="number"
                        value={gstSettings.defaultUTGST}
                        onChange={(e) => setGSTSettings({...gstSettings, defaultUTGST: parseFloat(e.target.value)})}
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* GST Rates Tab */}
          <TabsContent value="rates" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Percent className="h-5 w-5 text-orange-600" />
                  GST Rate Configuration
                </CardTitle>
                <CardDescription>
                  Manage GST rates for different types of goods and services
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between items-center mb-4">
                  <div className="flex gap-2 items-center">
              <Button onClick={() => setShowAddRate(true)}>
                      <Plus className="h-4 w-4 mr-2" />
                      Add New Rate
                    </Button>
                    <Button variant="outline">
                      <Edit className="h-4 w-4 mr-2" />
                      Edit Rate
                    </Button>
                    <Button variant="outline" className="text-red-600">
                      <Trash2 className="h-4 w-4 mr-2" />
                      Delete Rate
                    </Button>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-semibold">GST Rate</th>
                        <th className="text-left py-3 px-4 font-semibold">CGST</th>
                        <th className="text-left py-3 px-4 font-semibold">SGST</th>
                        <th className="text-left py-3 px-4 font-semibold">IGST</th>
                        <th className="text-left py-3 px-4 font-semibold">UTGST</th>
                        <th className="text-left py-3 px-4 font-semibold">Description</th>
                        <th className="text-left py-3 px-4 font-semibold">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {gstRates.map((rate, index) => (
                        <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                          <td className="py-3 px-4 font-mono">{rate.rate}%</td>
                          <td className="py-3 px-4 font-mono">{rate.cgst}%</td>
                          <td className="py-3 px-4 font-mono">{rate.sgst}%</td>
                          <td className="py-3 px-4 font-mono">{rate.igst}%</td>
                          <td className="py-3 px-4 font-mono">{rate.utgst}%</td>
                          <td className="py-3 px-4">{rate.description}</td>
                          <td className="py-3 px-4">{getStatusBadge(rate.status)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* HSN Codes Tab */}
          <TabsContent value="hsn" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Hash className="h-5 w-5 text-blue-600" />
                  HSN Code Management
                </CardTitle>
                <CardDescription>
                  Manage HSN codes for different goods and services
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between items-center mb-4">
                  <div className="flex gap-2 items-center">
              <Button onClick={() => setShowAddHSN(true)}>
                      <Plus className="h-4 w-4 mr-2" />
                      Add HSN Code
                    </Button>
                    <Button variant="outline">
                      <Upload className="h-4 w-4 mr-2" />
                      Import HSN Codes
                    </Button>
                    <Button variant="outline">
                      <Search className="h-4 w-4 mr-2" />
                      Search HSN
                    </Button>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-semibold">HSN Code</th>
                        <th className="text-left py-3 px-4 font-semibold">Description</th>
                        <th className="text-left py-3 px-4 font-semibold">GST Rate</th>
                        <th className="text-left py-3 px-4 font-semibold">Status</th>
                        <th className="text-left py-3 px-4 font-semibold">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {hsnCodes.map((hsn, index) => (
                        <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                          <td className="py-3 px-4 font-mono">{hsn.code}</td>
                          <td className="py-3 px-4">{hsn.description}</td>
                          <td className="py-3 px-4 font-mono">{hsn.gstRate}%</td>
                          <td className="py-3 px-4">{getStatusBadge(hsn.status)}</td>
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
              </CardContent>
            </Card>
          </TabsContent>

          {/* Account Mapping Tab */}
          <TabsContent value="mapping" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Database className="h-5 w-5 text-purple-600" />
                  Account-GST Mapping
                </CardTitle>
                <CardDescription>
                  Map accounts to GST rates and HSN codes
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between items-center mb-4">
                  <div className="flex gap-2 items-center">
              <Button onClick={() => setShowBulkConfig(true)}>
                      <Settings className="h-4 w-4 mr-2" />
                      Bulk Configuration
                    </Button>
                    <Button variant="outline">
                      <Search className="h-4 w-4 mr-2" />
                      Search Accounts
                    </Button>
                    <Button variant="outline">
                      <Download className="h-4 w-4 mr-2" />
                      Export Mapping
                    </Button>
                    <Button variant="outline">
                      <RefreshCw className="h-4 w-4 mr-2" />
                      Refresh
                    </Button>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-semibold">Account Code</th>
                        <th className="text-left py-3 px-4 font-semibold">Account Name</th>
                        <th className="text-left py-3 px-4 font-semibold">GST Applicable</th>
                        <th className="text-left py-3 px-4 font-semibold">GST Rate</th>
                        <th className="text-left py-3 px-4 font-semibold">HSN Code</th>
                      </tr>
                    </thead>
                    <tbody>
                      {accountMapping.map((account, index) => (
                        <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                          <td className="py-3 px-4 font-mono">{account.code}</td>
                          <td className="py-3 px-4">{account.name}</td>
                          <td className="py-3 px-4">
                            {account.gstApplicable ? (
                              <Badge className="bg-green-100 text-green-800">Yes</Badge>
                            ) : (
                              <Badge className="bg-gray-100 text-gray-800">No</Badge>
                            )}
                          </td>
                          <td className="py-3 px-4 font-mono">
                            {account.gstApplicable ? `${account.gstRate}%` : 'N/A'}
                          </td>
                          <td className="py-3 px-4 font-mono">
                            {account.gstApplicable ? account.hsnCode : 'N/A'}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>

            {/* GST Summary */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <PieChart className="h-5 w-5 text-green-600" />
                  GST Summary
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">
                      {accountMapping.length}
                    </div>
                    <div className="text-sm text-gray-600">Total Accounts</div>
                  </div>
                  <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">
                      {accountMapping.filter(a => a.gstApplicable).length}
                    </div>
                    <div className="text-sm text-gray-600">GST Applicable</div>
                  </div>
                  <div className="text-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <div className="text-2xl font-bold text-gray-600">
                      {accountMapping.filter(a => !a.gstApplicable).length}
                    </div>
                    <div className="text-sm text-gray-600">Non-GST Accounts</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Add Rate Dialog */}
        <Dialog open={showAddRate} onOpenChange={setShowAddRate}>
          <DialogContent className="max-w-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Plus className="h-5 w-5 text-orange-600" />
                Add New GST Rate
              </DialogTitle>
              <DialogDescription>
                Add a new GST rate configuration
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="rate">GST Rate (%)</Label>
                  <Input
                    id="rate"
                    type="number"
                    value={newRate.rate}
                    onChange={(e) => setNewRate({...newRate, rate: parseFloat(e.target.value)})}
                  />
                </div>
                <div>
                  <Label htmlFor="description">Description</Label>
                  <Input
                    id="description"
                    value={newRate.description}
                    onChange={(e) => setNewRate({...newRate, description: e.target.value})}
                  />
                </div>
                <div>
                  <Label htmlFor="cgst">CGST (%)</Label>
                  <Input
                    id="cgst"
                    type="number"
                    value={newRate.cgst}
                    onChange={(e) => setNewRate({...newRate, cgst: parseFloat(e.target.value)})}
                  />
                </div>
                <div>
                  <Label htmlFor="sgst">SGST (%)</Label>
                  <Input
                    id="sgst"
                    type="number"
                    value={newRate.sgst}
                    onChange={(e) => setNewRate({...newRate, sgst: parseFloat(e.target.value)})}
                  />
                </div>
                <div>
                  <Label htmlFor="igst">IGST (%)</Label>
                  <Input
                    id="igst"
                    type="number"
                    value={newRate.igst}
                    onChange={(e) => setNewRate({...newRate, igst: parseFloat(e.target.value)})}
                  />
                </div>
                <div>
                  <Label htmlFor="utgst">UTGST (%)</Label>
                  <Input
                    id="utgst"
                    type="number"
                    value={newRate.utgst}
                    onChange={(e) => setNewRate({...newRate, utgst: parseFloat(e.target.value)})}
                  />
                </div>
              </div>
            </div>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowAddRate(false)}>
                Cancel
              </Button>
              <Button onClick={handleAddRate}>
                <Plus className="h-4 w-4 mr-2" />
                Add Rate
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Add HSN Dialog */}
        <Dialog open={showAddHSN} onOpenChange={setShowAddHSN}>
          <DialogContent className="max-w-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Plus className="h-5 w-5 text-blue-600" />
                Add New HSN Code
              </DialogTitle>
              <DialogDescription>
                Add a new HSN code for goods and services
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="hsnCode">HSN Code</Label>
                  <Input
                    id="hsnCode"
                    value={newHSN.code}
                    onChange={(e) => setNewHSN({...newHSN, code: e.target.value})}
                    placeholder="9987"
                  />
                </div>
                <div>
                  <Label htmlFor="hsnGstRate">GST Rate (%)</Label>
                  <Input
                    id="hsnGstRate"
                    type="number"
                    value={newHSN.gstRate}
                    onChange={(e) => setNewHSN({...newHSN, gstRate: parseFloat(e.target.value)})}
                  />
                </div>
                <div className="md:col-span-2">
                  <Label htmlFor="hsnDescription">Description</Label>
                  <Input
                    id="hsnDescription"
                    value={newHSN.description}
                    onChange={(e) => setNewHSN({...newHSN, description: e.target.value})}
                    placeholder="Business Support Services"
                  />
                </div>
              </div>
            </div>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowAddHSN(false)}>
                Cancel
              </Button>
              <Button onClick={handleAddHSN}>
                <Plus className="h-4 w-4 mr-2" />
                Add HSN Code
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Bulk Configuration Dialog */}
        <Dialog open={showBulkConfig} onOpenChange={setShowBulkConfig}>
          <DialogContent className="max-w-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5 text-purple-600" />
                Bulk GST Configuration
              </DialogTitle>
              <DialogDescription>
                Apply GST settings to multiple accounts at once
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div>
                <Label htmlFor="defaultGSTRate">Default GST Rate (%)</Label>
                <Select value={bulkConfig.defaultGSTRate.toString()} onValueChange={(value) => setBulkConfig({...bulkConfig, defaultGSTRate: parseFloat(value)})}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="0">0%</SelectItem>
                    <SelectItem value="5">5%</SelectItem>
                    <SelectItem value="12">12%</SelectItem>
                    <SelectItem value="18">18%</SelectItem>
                    <SelectItem value="28">28%</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <Label htmlFor="defaultHSNCode">Default HSN Code</Label>
                <Input
                  id="defaultHSNCode"
                  value={bulkConfig.defaultHSNCode}
                  onChange={(e) => setBulkConfig({...bulkConfig, defaultHSNCode: e.target.value})}
                  placeholder="9987"
                />
              </div>
              
              <div className="space-y-2">
                <Label>Apply to:</Label>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      id="applyToSales" 
                      checked={bulkConfig.applyToSales}
                      onCheckedChange={(checked) => setBulkConfig({...bulkConfig, applyToSales: checked as boolean})}
                    />
                    <Label htmlFor="applyToSales">Sales Accounts</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      id="applyToPurchase" 
                      checked={bulkConfig.applyToPurchase}
                      onCheckedChange={(checked) => setBulkConfig({...bulkConfig, applyToPurchase: checked as boolean})}
                    />
                    <Label htmlFor="applyToPurchase">Purchase Accounts</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      id="applyToExpenses" 
                      checked={bulkConfig.applyToExpenses}
                      onCheckedChange={(checked) => setBulkConfig({...bulkConfig, applyToExpenses: checked as boolean})}
                    />
                    <Label htmlFor="applyToExpenses">Expense Accounts</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      id="applyToAssets" 
                      checked={bulkConfig.applyToAssets}
                      onCheckedChange={(checked) => setBulkConfig({...bulkConfig, applyToAssets: checked as boolean})}
                    />
                    <Label htmlFor="applyToAssets">Asset Accounts</Label>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowBulkConfig(false)}>
                Cancel
              </Button>
              <Button onClick={handleBulkConfig}>
                <Settings className="h-4 w-4 mr-2" />
                Apply Changes
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Export Dialog */}
        <Dialog open={showExport} onOpenChange={setShowExport}>
          <DialogContent className="max-w-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Download className="h-5 w-5 text-orange-600" />
                Export GST Configuration
              </DialogTitle>
              <DialogDescription>
                Choose export format and options for your GST configuration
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
                    <Checkbox id="includeSettings" defaultChecked />
                    <Label htmlFor="includeSettings">Include GST Settings</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeRates" defaultChecked />
                    <Label htmlFor="includeRates">Include GST Rates</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeHSN" defaultChecked />
                    <Label htmlFor="includeHSN">Include HSN Codes</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeMapping" defaultChecked />
                    <Label htmlFor="includeMapping">Include Account Mapping</Label>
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
                Export Configuration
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
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5 text-gray-500" />
                  GST Settings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="gstNumber">GST Registration Number</Label>
                    <Input
                      id="gstNumber"
                      value={gstSettings.gstNumber}
                      onChange={(e) => setGSTSettings({...gstSettings, gstNumber: e.target.value})}
                    />
                  </div>
                  <div>
                    <Label htmlFor="companyName">Company Name</Label>
                    <Input
                      id="companyName"
                      value={gstSettings.companyName}
                      onChange={(e) => setGSTSettings({...gstSettings, companyName: e.target.value})}
                    />
                  </div>
                  <div>
                    <Label htmlFor="gstRegistrationDate">GST Registration Date</Label>
                    <Input
                      id="gstRegistrationDate"
                      type="date"
                      value={gstSettings.gstRegistrationDate}
                      onChange={(e) => setGSTSettings({...gstSettings, gstRegistrationDate: e.target.value})}
                    />
                  </div>
                  <div>
                    <Label htmlFor="gstStatus">GST Status</Label>
                    <Select value={gstSettings.gstStatus} onValueChange={(value) => setGSTSettings({...gstSettings, gstStatus: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Active">Active</SelectItem>
                        <SelectItem value="Inactive">Inactive</SelectItem>
                        <SelectItem value="Suspended">Suspended</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="returnFilingFrequency">Return Filing Frequency</Label>
                    <Select value={gstSettings.returnFilingFrequency} onValueChange={(value) => setGSTSettings({...gstSettings, returnFilingFrequency: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Monthly">Monthly</SelectItem>
                        <SelectItem value="Quarterly">Quarterly</SelectItem>
                        <SelectItem value="Annually">Annually</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="returnFilingDueDate">Return Filing Due Date</Label>
                    <Input
                      id="returnFilingDueDate"
                      value={gstSettings.returnFilingDueDate}
                      onChange={(e) => setGSTSettings({...gstSettings, returnFilingDueDate: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold">Default GST Rates</h4>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div>
                      <Label htmlFor="defaultCGST">CGST (%)</Label>
                      <Input
                        id="defaultCGST"
                        type="number"
                        value={gstSettings.defaultCGST}
                        onChange={(e) => setGSTSettings({...gstSettings, defaultCGST: parseFloat(e.target.value)})}
                      />
                    </div>
                    <div>
                      <Label htmlFor="defaultSGST">SGST (%)</Label>
                      <Input
                        id="defaultSGST"
                        type="number"
                        value={gstSettings.defaultSGST}
                        onChange={(e) => setGSTSettings({...gstSettings, defaultSGST: parseFloat(e.target.value)})}
                      />
                    </div>
                    <div>
                      <Label htmlFor="defaultIGST">IGST (%)</Label>
                      <Input
                        id="defaultIGST"
                        type="number"
                        value={gstSettings.defaultIGST}
                        onChange={(e) => setGSTSettings({...gstSettings, defaultIGST: parseFloat(e.target.value)})}
                      />
                    </div>
                    <div>
                      <Label htmlFor="defaultUTGST">UTGST (%)</Label>
                      <Input
                        id="defaultUTGST"
                        type="number"
                        value={gstSettings.defaultUTGST}
                        onChange={(e) => setGSTSettings({...gstSettings, defaultUTGST: parseFloat(e.target.value)})}
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* GST Rates Tab */}
          <TabsContent value="rates" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Percent className="h-5 w-5 text-orange-600" />
                  GST Rate Configuration
                </CardTitle>
                <CardDescription>
                  Manage GST rates for different types of goods and services
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between items-center mb-4">
                  <div className="flex gap-2 items-center">
              <Button onClick={() => setShowAddRate(true)}>
                      <Plus className="h-4 w-4 mr-2" />
                      Add New Rate
                    </Button>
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
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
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
  const [showAddHSN, setShowAddHSN] = useState(false)
  const [showBulkConfig, setShowBulkConfig] = useState(false)
  const [showExport, setShowExport] = useState(false)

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

  const handleAddRate = () => {
    setGSTRates([...gstRates, newRate])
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

  const handleAddHSN = () => {
    setHSNCodes([...hsnCodes, newHSN])
    setNewHSN({
      code: '',
      description: '',
      gstRate: 18,
      status: 'Active'
    })
    setShowAddHSN(false)
  }

  const handleBulkConfig = () => {
    // Apply bulk configuration logic here
    console.log('Applying bulk configuration:', bulkConfig)
    setShowBulkConfig(false)
  }

  
  const handleEditclassNameh4w4mr2EditRate = () => {
    console.log('<Edit className="h-4 w-4 mr-2" />
                      Edit Rate clicked');
    // TODO: Implement <Edit className="h-4 w-4 mr-2" />
                      Edit Rate functionality
  };
return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                <Percent className="h-8 w-8 text-orange-600" />
                GST Configuration
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                📊 Financial Management &gt; ⚙️ Settings &gt; 🧾 GST Configuration
              </p>
            </div>
            <div className="flex gap-2 items-center">
              <Button variant="outline" onClick={() => setShowExport(true)}>
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              <Button className="bg-orange-600 hover:bg-orange-700 text-white">
                <Save className="h-4 w-4 mr-2" />
                Save Settings
              </Button>
            </div>
          </div>
        </div>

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
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5 text-gray-500" />
                  GST Settings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="gstNumber">GST Registration Number</Label>
                    <Input
                      id="gstNumber"
                      value={gstSettings.gstNumber}
                      onChange={(e) => setGSTSettings({...gstSettings, gstNumber: e.target.value})}
                    />
                  </div>
                  <div>
                    <Label htmlFor="companyName">Company Name</Label>
                    <Input
                      id="companyName"
                      value={gstSettings.companyName}
                      onChange={(e) => setGSTSettings({...gstSettings, companyName: e.target.value})}
                    />
                  </div>
                  <div>
                    <Label htmlFor="gstRegistrationDate">GST Registration Date</Label>
                    <Input
                      id="gstRegistrationDate"
                      type="date"
                      value={gstSettings.gstRegistrationDate}
                      onChange={(e) => setGSTSettings({...gstSettings, gstRegistrationDate: e.target.value})}
                    />
                  </div>
                  <div>
                    <Label htmlFor="gstStatus">GST Status</Label>
                    <Select value={gstSettings.gstStatus} onValueChange={(value) => setGSTSettings({...gstSettings, gstStatus: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Active">Active</SelectItem>
                        <SelectItem value="Inactive">Inactive</SelectItem>
                        <SelectItem value="Suspended">Suspended</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="returnFilingFrequency">Return Filing Frequency</Label>
                    <Select value={gstSettings.returnFilingFrequency} onValueChange={(value) => setGSTSettings({...gstSettings, returnFilingFrequency: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Monthly">Monthly</SelectItem>
                        <SelectItem value="Quarterly">Quarterly</SelectItem>
                        <SelectItem value="Annually">Annually</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="returnFilingDueDate">Return Filing Due Date</Label>
                    <Input
                      id="returnFilingDueDate"
                      value={gstSettings.returnFilingDueDate}
                      onChange={(e) => setGSTSettings({...gstSettings, returnFilingDueDate: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold">Default GST Rates</h4>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div>
                      <Label htmlFor="defaultCGST">CGST (%)</Label>
                      <Input
                        id="defaultCGST"
                        type="number"
                        value={gstSettings.defaultCGST}
                        onChange={(e) => setGSTSettings({...gstSettings, defaultCGST: parseFloat(e.target.value)})}
                      />
                    </div>
                    <div>
                      <Label htmlFor="defaultSGST">SGST (%)</Label>
                      <Input
                        id="defaultSGST"
                        type="number"
                        value={gstSettings.defaultSGST}
                        onChange={(e) => setGSTSettings({...gstSettings, defaultSGST: parseFloat(e.target.value)})}
                      />
                    </div>
                    <div>
                      <Label htmlFor="defaultIGST">IGST (%)</Label>
                      <Input
                        id="defaultIGST"
                        type="number"
                        value={gstSettings.defaultIGST}
                        onChange={(e) => setGSTSettings({...gstSettings, defaultIGST: parseFloat(e.target.value)})}
                      />
                    </div>
                    <div>
                      <Label htmlFor="defaultUTGST">UTGST (%)</Label>
                      <Input
                        id="defaultUTGST"
                        type="number"
                        value={gstSettings.defaultUTGST}
                        onChange={(e) => setGSTSettings({...gstSettings, defaultUTGST: parseFloat(e.target.value)})}
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* GST Rates Tab */}
          <TabsContent value="rates" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Percent className="h-5 w-5 text-orange-600" />
                  GST Rate Configuration
                </CardTitle>
                <CardDescription>
                  Manage GST rates for different types of goods and services
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between items-center mb-4">
                  <div className="flex gap-2 items-center">
              <Button onClick={() => setShowAddRate(true)}>
                      <Plus className="h-4 w-4 mr-2" />
                      Add New Rate
                    </Button>
                    <Buttonvariant="outline" onClick={handleEditclassNameh4w4mr2EditRate}>
                      <Edit className="h-4 w-4 mr-2" />
                      Edit Rate
                    </Button>
                    <Button variant="outline" className="text-red-600">
                      <Trash2 className="h-4 w-4 mr-2" />
                      Delete Rate
                    </Button>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-semibold">GST Rate</th>
                        <th className="text-left py-3 px-4 font-semibold">CGST</th>
                        <th className="text-left py-3 px-4 font-semibold">SGST</th>
                        <th className="text-left py-3 px-4 font-semibold">IGST</th>
                        <th className="text-left py-3 px-4 font-semibold">UTGST</th>
                        <th className="text-left py-3 px-4 font-semibold">Description</th>
                        <th className="text-left py-3 px-4 font-semibold">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {gstRates.map((rate, index) => (
                        <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                          <td className="py-3 px-4 font-mono">{rate.rate}%</td>
                          <td className="py-3 px-4 font-mono">{rate.cgst}%</td>
                          <td className="py-3 px-4 font-mono">{rate.sgst}%</td>
                          <td className="py-3 px-4 font-mono">{rate.igst}%</td>
                          <td className="py-3 px-4 font-mono">{rate.utgst}%</td>
                          <td className="py-3 px-4">{rate.description}</td>
                          <td className="py-3 px-4">{getStatusBadge(rate.status)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* HSN Codes Tab */}
          <TabsContent value="hsn" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Hash className="h-5 w-5 text-blue-600" />
                  HSN Code Management
                </CardTitle>
                <CardDescription>
                  Manage HSN codes for different goods and services
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between items-center mb-4">
                  <div className="flex gap-2 items-center">
              <Button onClick={() => setShowAddHSN(true)}>
                      <Plus className="h-4 w-4 mr-2" />
                      Add HSN Code
                    </Button>
                    <Button variant="outline">
                      <Upload className="h-4 w-4 mr-2" />
                      Import HSN Codes
                    </Button>
                    <Button variant="outline">
                      <Search className="h-4 w-4 mr-2" />
                      Search HSN
                    </Button>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-semibold">HSN Code</th>
                        <th className="text-left py-3 px-4 font-semibold">Description</th>
                        <th className="text-left py-3 px-4 font-semibold">GST Rate</th>
                        <th className="text-left py-3 px-4 font-semibold">Status</th>
                        <th className="text-left py-3 px-4 font-semibold">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {hsnCodes.map((hsn, index) => (
                        <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                          <td className="py-3 px-4 font-mono">{hsn.code}</td>
                          <td className="py-3 px-4">{hsn.description}</td>
                          <td className="py-3 px-4 font-mono">{hsn.gstRate}%</td>
                          <td className="py-3 px-4">{getStatusBadge(hsn.status)}</td>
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
              </CardContent>
            </Card>
          </TabsContent>

          {/* Account Mapping Tab */}
          <TabsContent value="mapping" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Database className="h-5 w-5 text-purple-600" />
                  Account-GST Mapping
                </CardTitle>
                <CardDescription>
                  Map accounts to GST rates and HSN codes
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between items-center mb-4">
                  <div className="flex gap-2 items-center">
              <Button onClick={() => setShowBulkConfig(true)}>
                      <Settings className="h-4 w-4 mr-2" />
                      Bulk Configuration
                    </Button>
                    <Button variant="outline">
                      <Search className="h-4 w-4 mr-2" />
                      Search Accounts
                    </Button>
                    <Button variant="outline">
                      <Download className="h-4 w-4 mr-2" />
                      Export Mapping
                    </Button>
                    <Button variant="outline">
                      <RefreshCw className="h-4 w-4 mr-2" />
                      Refresh
                    </Button>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-semibold">Account Code</th>
                        <th className="text-left py-3 px-4 font-semibold">Account Name</th>
                        <th className="text-left py-3 px-4 font-semibold">GST Applicable</th>
                        <th className="text-left py-3 px-4 font-semibold">GST Rate</th>
                        <th className="text-left py-3 px-4 font-semibold">HSN Code</th>
                      </tr>
                    </thead>
                    <tbody>
                      {accountMapping.map((account, index) => (
                        <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                          <td className="py-3 px-4 font-mono">{account.code}</td>
                          <td className="py-3 px-4">{account.name}</td>
                          <td className="py-3 px-4">
                            {account.gstApplicable ? (
                              <Badge className="bg-green-100 text-green-800">Yes</Badge>
                            ) : (
                              <Badge className="bg-gray-100 text-gray-800">No</Badge>
                            )}
                          </td>
                          <td className="py-3 px-4 font-mono">
                            {account.gstApplicable ? `${account.gstRate}%` : 'N/A'}
                          </td>
                          <td className="py-3 px-4 font-mono">
                            {account.gstApplicable ? account.hsnCode : 'N/A'}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>

            {/* GST Summary */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <PieChart className="h-5 w-5 text-green-600" />
                  GST Summary
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">
                      {accountMapping.length}
                    </div>
                    <div className="text-sm text-gray-600">Total Accounts</div>
                  </div>
                  <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">
                      {accountMapping.filter(a => a.gstApplicable).length}
                    </div>
                    <div className="text-sm text-gray-600">GST Applicable</div>
                  </div>
                  <div className="text-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <div className="text-2xl font-bold text-gray-600">
                      {accountMapping.filter(a => !a.gstApplicable).length}
                    </div>
                    <div className="text-sm text-gray-600">Non-GST Accounts</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Add Rate Dialog */}
        <Dialog open={showAddRate} onOpenChange={setShowAddRate}>
          <DialogContent className="max-w-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Plus className="h-5 w-5 text-orange-600" />
                Add New GST Rate
              </DialogTitle>
              <DialogDescription>
                Add a new GST rate configuration
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="rate">GST Rate (%)</Label>
                  <Input
                    id="rate"
                    type="number"
                    value={newRate.rate}
                    onChange={(e) => setNewRate({...newRate, rate: parseFloat(e.target.value)})}
                  />
                </div>
                <div>
                  <Label htmlFor="description">Description</Label>
                  <Input
                    id="description"
                    value={newRate.description}
                    onChange={(e) => setNewRate({...newRate, description: e.target.value})}
                  />
                </div>
                <div>
                  <Label htmlFor="cgst">CGST (%)</Label>
                  <Input
                    id="cgst"
                    type="number"
                    value={newRate.cgst}
                    onChange={(e) => setNewRate({...newRate, cgst: parseFloat(e.target.value)})}
                  />
                </div>
                <div>
                  <Label htmlFor="sgst">SGST (%)</Label>
                  <Input
                    id="sgst"
                    type="number"
                    value={newRate.sgst}
                    onChange={(e) => setNewRate({...newRate, sgst: parseFloat(e.target.value)})}
                  />
                </div>
                <div>
                  <Label htmlFor="igst">IGST (%)</Label>
                  <Input
                    id="igst"
                    type="number"
                    value={newRate.igst}
                    onChange={(e) => setNewRate({...newRate, igst: parseFloat(e.target.value)})}
                  />
                </div>
                <div>
                  <Label htmlFor="utgst">UTGST (%)</Label>
                  <Input
                    id="utgst"
                    type="number"
                    value={newRate.utgst}
                    onChange={(e) => setNewRate({...newRate, utgst: parseFloat(e.target.value)})}
                  />
                </div>
              </div>
            </div>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowAddRate(false)}>
                Cancel
              </Button>
              <Button onClick={handleAddRate}>
                <Plus className="h-4 w-4 mr-2" />
                Add Rate
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Add HSN Dialog */}
        <Dialog open={showAddHSN} onOpenChange={setShowAddHSN}>
          <DialogContent className="max-w-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Plus className="h-5 w-5 text-blue-600" />
                Add New HSN Code
              </DialogTitle>
              <DialogDescription>
                Add a new HSN code for goods and services
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="hsnCode">HSN Code</Label>
                  <Input
                    id="hsnCode"
                    value={newHSN.code}
                    onChange={(e) => setNewHSN({...newHSN, code: e.target.value})}
                    placeholder="9987"
                  />
                </div>
                <div>
                  <Label htmlFor="hsnGstRate">GST Rate (%)</Label>
                  <Input
                    id="hsnGstRate"
                    type="number"
                    value={newHSN.gstRate}
                    onChange={(e) => setNewHSN({...newHSN, gstRate: parseFloat(e.target.value)})}
                  />
                </div>
                <div className="md:col-span-2">
                  <Label htmlFor="hsnDescription">Description</Label>
                  <Input
                    id="hsnDescription"
                    value={newHSN.description}
                    onChange={(e) => setNewHSN({...newHSN, description: e.target.value})}
                    placeholder="Business Support Services"
                  />
                </div>
              </div>
            </div>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowAddHSN(false)}>
                Cancel
              </Button>
              <Button onClick={handleAddHSN}>
                <Plus className="h-4 w-4 mr-2" />
                Add HSN Code
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Bulk Configuration Dialog */}
        <Dialog open={showBulkConfig} onOpenChange={setShowBulkConfig}>
          <DialogContent className="max-w-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5 text-purple-600" />
                Bulk GST Configuration
              </DialogTitle>
              <DialogDescription>
                Apply GST settings to multiple accounts at once
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div>
                <Label htmlFor="defaultGSTRate">Default GST Rate (%)</Label>
                <Select value={bulkConfig.defaultGSTRate.toString()} onValueChange={(value) => setBulkConfig({...bulkConfig, defaultGSTRate: parseFloat(value)})}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="0">0%</SelectItem>
                    <SelectItem value="5">5%</SelectItem>
                    <SelectItem value="12">12%</SelectItem>
                    <SelectItem value="18">18%</SelectItem>
                    <SelectItem value="28">28%</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <Label htmlFor="defaultHSNCode">Default HSN Code</Label>
                <Input
                  id="defaultHSNCode"
                  value={bulkConfig.defaultHSNCode}
                  onChange={(e) => setBulkConfig({...bulkConfig, defaultHSNCode: e.target.value})}
                  placeholder="9987"
                />
              </div>
              
              <div className="space-y-2">
                <Label>Apply to:</Label>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      id="applyToSales" 
                      checked={bulkConfig.applyToSales}
                      onCheckedChange={(checked) => setBulkConfig({...bulkConfig, applyToSales: checked as boolean})}
                    />
                    <Label htmlFor="applyToSales">Sales Accounts</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      id="applyToPurchase" 
                      checked={bulkConfig.applyToPurchase}
                      onCheckedChange={(checked) => setBulkConfig({...bulkConfig, applyToPurchase: checked as boolean})}
                    />
                    <Label htmlFor="applyToPurchase">Purchase Accounts</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      id="applyToExpenses" 
                      checked={bulkConfig.applyToExpenses}
                      onCheckedChange={(checked) => setBulkConfig({...bulkConfig, applyToExpenses: checked as boolean})}
                    />
                    <Label htmlFor="applyToExpenses">Expense Accounts</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      id="applyToAssets" 
                      checked={bulkConfig.applyToAssets}
                      onCheckedChange={(checked) => setBulkConfig({...bulkConfig, applyToAssets: checked as boolean})}
                    />
                    <Label htmlFor="applyToAssets">Asset Accounts</Label>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowBulkConfig(false)}>
                Cancel
              </Button>
              <Button onClick={handleBulkConfig}>
                <Settings className="h-4 w-4 mr-2" />
                Apply Changes
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Export Dialog */}
        <Dialog open={showExport} onOpenChange={setShowExport}>
          <DialogContent className="max-w-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Download className="h-5 w-5 text-orange-600" />
                Export GST Configuration
              </DialogTitle>
              <DialogDescription>
                Choose export format and options for your GST configuration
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
                    <Checkbox id="includeSettings" defaultChecked />
                    <Label htmlFor="includeSettings">Include GST Settings</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeRates" defaultChecked />
                    <Label htmlFor="includeRates">Include GST Rates</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeHSN" defaultChecked />
                    <Label htmlFor="includeHSN">Include HSN Codes</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeMapping" defaultChecked />
                    <Label htmlFor="includeMapping">Include Account Mapping</Label>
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
                Export Configuration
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
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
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
  const [showAddHSN, setShowAddHSN] = useState(false)
  const [showBulkConfig, setShowBulkConfig] = useState(false)
  const [showExport, setShowExport] = useState(false)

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

  const handleAddRate = () => {
    setGSTRates([...gstRates, newRate])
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

  const handleAddHSN = () => {
    setHSNCodes([...hsnCodes, newHSN])
    setNewHSN({
      code: '',
      description: '',
      gstRate: 18,
      status: 'Active'
    })
    setShowAddHSN(false)
  }

  const handleBulkConfig = () => {
    // Apply bulk configuration logic here
    console.log('Applying bulk configuration:', bulkConfig)
    setShowBulkConfig(false)
  }

  
  const handleTrash2classNameh4w4mr2DeleteRate = () => {
    console.log('<Trash2 className="h-4 w-4 mr-2" />
                      Delete Rate clicked');
    // TODO: Implement <Trash2 className="h-4 w-4 mr-2" />
                      Delete Rate functionality
  };
return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                <Percent className="h-8 w-8 text-orange-600" />
                GST Configuration
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                📊 Financial Management &gt; ⚙️ Settings &gt; 🧾 GST Configuration
              </p>
            </div>
            <div className="flex gap-2 items-center">
              <Button variant="outline" onClick={() => setShowExport(true)}>
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              <Button className="bg-orange-600 hover:bg-orange-700 text-white">
                <Save className="h-4 w-4 mr-2" />
                Save Settings
              </Button>
            </div>
          </div>
        </div>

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
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5 text-gray-500" />
                  GST Settings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="gstNumber">GST Registration Number</Label>
                    <Input
                      id="gstNumber"
                      value={gstSettings.gstNumber}
                      onChange={(e) => setGSTSettings({...gstSettings, gstNumber: e.target.value})}
                    />
                  </div>
                  <div>
                    <Label htmlFor="companyName">Company Name</Label>
                    <Input
                      id="companyName"
                      value={gstSettings.companyName}
                      onChange={(e) => setGSTSettings({...gstSettings, companyName: e.target.value})}
                    />
                  </div>
                  <div>
                    <Label htmlFor="gstRegistrationDate">GST Registration Date</Label>
                    <Input
                      id="gstRegistrationDate"
                      type="date"
                      value={gstSettings.gstRegistrationDate}
                      onChange={(e) => setGSTSettings({...gstSettings, gstRegistrationDate: e.target.value})}
                    />
                  </div>
                  <div>
                    <Label htmlFor="gstStatus">GST Status</Label>
                    <Select value={gstSettings.gstStatus} onValueChange={(value) => setGSTSettings({...gstSettings, gstStatus: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Active">Active</SelectItem>
                        <SelectItem value="Inactive">Inactive</SelectItem>
                        <SelectItem value="Suspended">Suspended</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="returnFilingFrequency">Return Filing Frequency</Label>
                    <Select value={gstSettings.returnFilingFrequency} onValueChange={(value) => setGSTSettings({...gstSettings, returnFilingFrequency: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Monthly">Monthly</SelectItem>
                        <SelectItem value="Quarterly">Quarterly</SelectItem>
                        <SelectItem value="Annually">Annually</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="returnFilingDueDate">Return Filing Due Date</Label>
                    <Input
                      id="returnFilingDueDate"
                      value={gstSettings.returnFilingDueDate}
                      onChange={(e) => setGSTSettings({...gstSettings, returnFilingDueDate: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold">Default GST Rates</h4>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div>
                      <Label htmlFor="defaultCGST">CGST (%)</Label>
                      <Input
                        id="defaultCGST"
                        type="number"
                        value={gstSettings.defaultCGST}
                        onChange={(e) => setGSTSettings({...gstSettings, defaultCGST: parseFloat(e.target.value)})}
                      />
                    </div>
                    <div>
                      <Label htmlFor="defaultSGST">SGST (%)</Label>
                      <Input
                        id="defaultSGST"
                        type="number"
                        value={gstSettings.defaultSGST}
                        onChange={(e) => setGSTSettings({...gstSettings, defaultSGST: parseFloat(e.target.value)})}
                      />
                    </div>
                    <div>
                      <Label htmlFor="defaultIGST">IGST (%)</Label>
                      <Input
                        id="defaultIGST"
                        type="number"
                        value={gstSettings.defaultIGST}
                        onChange={(e) => setGSTSettings({...gstSettings, defaultIGST: parseFloat(e.target.value)})}
                      />
                    </div>
                    <div>
                      <Label htmlFor="defaultUTGST">UTGST (%)</Label>
                      <Input
                        id="defaultUTGST"
                        type="number"
                        value={gstSettings.defaultUTGST}
                        onChange={(e) => setGSTSettings({...gstSettings, defaultUTGST: parseFloat(e.target.value)})}
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* GST Rates Tab */}
          <TabsContent value="rates" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Percent className="h-5 w-5 text-orange-600" />
                  GST Rate Configuration
                </CardTitle>
                <CardDescription>
                  Manage GST rates for different types of goods and services
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between items-center mb-4">
                  <div className="flex gap-2 items-center">
              <Button onClick={() => setShowAddRate(true)}>
                      <Plus className="h-4 w-4 mr-2" />
                      Add New Rate
                    </Button>
                    <Button variant="outline">
                      <Edit className="h-4 w-4 mr-2" />
                      Edit Rate
                    </Button>
                    <Buttonvariant="outline" className="text-red-600" onClick={handleTrash2classNameh4w4mr2DeleteRate}>
                      <Trash2 className="h-4 w-4 mr-2" />
                      Delete Rate
                    </Button>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-semibold">GST Rate</th>
                        <th className="text-left py-3 px-4 font-semibold">CGST</th>
                        <th className="text-left py-3 px-4 font-semibold">SGST</th>
                        <th className="text-left py-3 px-4 font-semibold">IGST</th>
                        <th className="text-left py-3 px-4 font-semibold">UTGST</th>
                        <th className="text-left py-3 px-4 font-semibold">Description</th>
                        <th className="text-left py-3 px-4 font-semibold">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {gstRates.map((rate, index) => (
                        <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                          <td className="py-3 px-4 font-mono">{rate.rate}%</td>
                          <td className="py-3 px-4 font-mono">{rate.cgst}%</td>
                          <td className="py-3 px-4 font-mono">{rate.sgst}%</td>
                          <td className="py-3 px-4 font-mono">{rate.igst}%</td>
                          <td className="py-3 px-4 font-mono">{rate.utgst}%</td>
                          <td className="py-3 px-4">{rate.description}</td>
                          <td className="py-3 px-4">{getStatusBadge(rate.status)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* HSN Codes Tab */}
          <TabsContent value="hsn" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Hash className="h-5 w-5 text-blue-600" />
                  HSN Code Management
                </CardTitle>
                <CardDescription>
                  Manage HSN codes for different goods and services
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between items-center mb-4">
                  <div className="flex gap-2 items-center">
              <Button onClick={() => setShowAddHSN(true)}>
                      <Plus className="h-4 w-4 mr-2" />
                      Add HSN Code
                    </Button>
                    <Button variant="outline">
                      <Upload className="h-4 w-4 mr-2" />
                      Import HSN Codes
                    </Button>
                    <Button variant="outline">
                      <Search className="h-4 w-4 mr-2" />
                      Search HSN
                    </Button>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-semibold">HSN Code</th>
                        <th className="text-left py-3 px-4 font-semibold">Description</th>
                        <th className="text-left py-3 px-4 font-semibold">GST Rate</th>
                        <th className="text-left py-3 px-4 font-semibold">Status</th>
                        <th className="text-left py-3 px-4 font-semibold">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {hsnCodes.map((hsn, index) => (
                        <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                          <td className="py-3 px-4 font-mono">{hsn.code}</td>
                          <td className="py-3 px-4">{hsn.description}</td>
                          <td className="py-3 px-4 font-mono">{hsn.gstRate}%</td>
                          <td className="py-3 px-4">{getStatusBadge(hsn.status)}</td>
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
              </CardContent>
            </Card>
          </TabsContent>

          {/* Account Mapping Tab */}
          <TabsContent value="mapping" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Database className="h-5 w-5 text-purple-600" />
                  Account-GST Mapping
                </CardTitle>
                <CardDescription>
                  Map accounts to GST rates and HSN codes
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between items-center mb-4">
                  <div className="flex gap-2 items-center">
              <Button onClick={() => setShowBulkConfig(true)}>
                      <Settings className="h-4 w-4 mr-2" />
                      Bulk Configuration
                    </Button>
                    <Button variant="outline">
                      <Search className="h-4 w-4 mr-2" />
                      Search Accounts
                    </Button>
                    <Button variant="outline">
                      <Download className="h-4 w-4 mr-2" />
                      Export Mapping
                    </Button>
                    <Button variant="outline">
                      <RefreshCw className="h-4 w-4 mr-2" />
                      Refresh
                    </Button>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-semibold">Account Code</th>
                        <th className="text-left py-3 px-4 font-semibold">Account Name</th>
                        <th className="text-left py-3 px-4 font-semibold">GST Applicable</th>
                        <th className="text-left py-3 px-4 font-semibold">GST Rate</th>
                        <th className="text-left py-3 px-4 font-semibold">HSN Code</th>
                      </tr>
                    </thead>
                    <tbody>
                      {accountMapping.map((account, index) => (
                        <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                          <td className="py-3 px-4 font-mono">{account.code}</td>
                          <td className="py-3 px-4">{account.name}</td>
                          <td className="py-3 px-4">
                            {account.gstApplicable ? (
                              <Badge className="bg-green-100 text-green-800">Yes</Badge>
                            ) : (
                              <Badge className="bg-gray-100 text-gray-800">No</Badge>
                            )}
                          </td>
                          <td className="py-3 px-4 font-mono">
                            {account.gstApplicable ? `${account.gstRate}%` : 'N/A'}
                          </td>
                          <td className="py-3 px-4 font-mono">
                            {account.gstApplicable ? account.hsnCode : 'N/A'}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>

            {/* GST Summary */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <PieChart className="h-5 w-5 text-green-600" />
                  GST Summary
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">
                      {accountMapping.length}
                    </div>
                    <div className="text-sm text-gray-600">Total Accounts</div>
                  </div>
                  <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">
                      {accountMapping.filter(a => a.gstApplicable).length}
                    </div>
                    <div className="text-sm text-gray-600">GST Applicable</div>
                  </div>
                  <div className="text-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <div className="text-2xl font-bold text-gray-600">
                      {accountMapping.filter(a => !a.gstApplicable).length}
                    </div>
                    <div className="text-sm text-gray-600">Non-GST Accounts</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Add Rate Dialog */}
        <Dialog open={showAddRate} onOpenChange={setShowAddRate}>
          <DialogContent className="max-w-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Plus className="h-5 w-5 text-orange-600" />
                Add New GST Rate
              </DialogTitle>
              <DialogDescription>
                Add a new GST rate configuration
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="rate">GST Rate (%)</Label>
                  <Input
                    id="rate"
                    type="number"
                    value={newRate.rate}
                    onChange={(e) => setNewRate({...newRate, rate: parseFloat(e.target.value)})}
                  />
                </div>
                <div>
                  <Label htmlFor="description">Description</Label>
                  <Input
                    id="description"
                    value={newRate.description}
                    onChange={(e) => setNewRate({...newRate, description: e.target.value})}
                  />
                </div>
                <div>
                  <Label htmlFor="cgst">CGST (%)</Label>
                  <Input
                    id="cgst"
                    type="number"
                    value={newRate.cgst}
                    onChange={(e) => setNewRate({...newRate, cgst: parseFloat(e.target.value)})}
                  />
                </div>
                <div>
                  <Label htmlFor="sgst">SGST (%)</Label>
                  <Input
                    id="sgst"
                    type="number"
                    value={newRate.sgst}
                    onChange={(e) => setNewRate({...newRate, sgst: parseFloat(e.target.value)})}
                  />
                </div>
                <div>
                  <Label htmlFor="igst">IGST (%)</Label>
                  <Input
                    id="igst"
                    type="number"
                    value={newRate.igst}
                    onChange={(e) => setNewRate({...newRate, igst: parseFloat(e.target.value)})}
                  />
                </div>
                <div>
                  <Label htmlFor="utgst">UTGST (%)</Label>
                  <Input
                    id="utgst"
                    type="number"
                    value={newRate.utgst}
                    onChange={(e) => setNewRate({...newRate, utgst: parseFloat(e.target.value)})}
                  />
                </div>
              </div>
            </div>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowAddRate(false)}>
                Cancel
              </Button>
              <Button onClick={handleAddRate}>
                <Plus className="h-4 w-4 mr-2" />
                Add Rate
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Add HSN Dialog */}
        <Dialog open={showAddHSN} onOpenChange={setShowAddHSN}>
          <DialogContent className="max-w-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Plus className="h-5 w-5 text-blue-600" />
                Add New HSN Code
              </DialogTitle>
              <DialogDescription>
                Add a new HSN code for goods and services
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="hsnCode">HSN Code</Label>
                  <Input
                    id="hsnCode"
                    value={newHSN.code}
                    onChange={(e) => setNewHSN({...newHSN, code: e.target.value})}
                    placeholder="9987"
                  />
                </div>
                <div>
                  <Label htmlFor="hsnGstRate">GST Rate (%)</Label>
                  <Input
                    id="hsnGstRate"
                    type="number"
                    value={newHSN.gstRate}
                    onChange={(e) => setNewHSN({...newHSN, gstRate: parseFloat(e.target.value)})}
                  />
                </div>
                <div className="md:col-span-2">
                  <Label htmlFor="hsnDescription">Description</Label>
                  <Input
                    id="hsnDescription"
                    value={newHSN.description}
                    onChange={(e) => setNewHSN({...newHSN, description: e.target.value})}
                    placeholder="Business Support Services"
                  />
                </div>
              </div>
            </div>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowAddHSN(false)}>
                Cancel
              </Button>
              <Button onClick={handleAddHSN}>
                <Plus className="h-4 w-4 mr-2" />
                Add HSN Code
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Bulk Configuration Dialog */}
        <Dialog open={showBulkConfig} onOpenChange={setShowBulkConfig}>
          <DialogContent className="max-w-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5 text-purple-600" />
                Bulk GST Configuration
              </DialogTitle>
              <DialogDescription>
                Apply GST settings to multiple accounts at once
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div>
                <Label htmlFor="defaultGSTRate">Default GST Rate (%)</Label>
                <Select value={bulkConfig.defaultGSTRate.toString()} onValueChange={(value) => setBulkConfig({...bulkConfig, defaultGSTRate: parseFloat(value)})}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="0">0%</SelectItem>
                    <SelectItem value="5">5%</SelectItem>
                    <SelectItem value="12">12%</SelectItem>
                    <SelectItem value="18">18%</SelectItem>
                    <SelectItem value="28">28%</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <Label htmlFor="defaultHSNCode">Default HSN Code</Label>
                <Input
                  id="defaultHSNCode"
                  value={bulkConfig.defaultHSNCode}
                  onChange={(e) => setBulkConfig({...bulkConfig, defaultHSNCode: e.target.value})}
                  placeholder="9987"
                />
              </div>
              
              <div className="space-y-2">
                <Label>Apply to:</Label>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      id="applyToSales" 
                      checked={bulkConfig.applyToSales}
                      onCheckedChange={(checked) => setBulkConfig({...bulkConfig, applyToSales: checked as boolean})}
                    />
                    <Label htmlFor="applyToSales">Sales Accounts</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      id="applyToPurchase" 
                      checked={bulkConfig.applyToPurchase}
                      onCheckedChange={(checked) => setBulkConfig({...bulkConfig, applyToPurchase: checked as boolean})}
                    />
                    <Label htmlFor="applyToPurchase">Purchase Accounts</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      id="applyToExpenses" 
                      checked={bulkConfig.applyToExpenses}
                      onCheckedChange={(checked) => setBulkConfig({...bulkConfig, applyToExpenses: checked as boolean})}
                    />
                    <Label htmlFor="applyToExpenses">Expense Accounts</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      id="applyToAssets" 
                      checked={bulkConfig.applyToAssets}
                      onCheckedChange={(checked) => setBulkConfig({...bulkConfig, applyToAssets: checked as boolean})}
                    />
                    <Label htmlFor="applyToAssets">Asset Accounts</Label>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowBulkConfig(false)}>
                Cancel
              </Button>
              <Button onClick={handleBulkConfig}>
                <Settings className="h-4 w-4 mr-2" />
                Apply Changes
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Export Dialog */}
        <Dialog open={showExport} onOpenChange={setShowExport}>
          <DialogContent className="max-w-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Download className="h-5 w-5 text-orange-600" />
                Export GST Configuration
              </DialogTitle>
              <DialogDescription>
                Choose export format and options for your GST configuration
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
                    <Checkbox id="includeSettings" defaultChecked />
                    <Label htmlFor="includeSettings">Include GST Settings</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeRates" defaultChecked />
                    <Label htmlFor="includeRates">Include GST Rates</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeHSN" defaultChecked />
                    <Label htmlFor="includeHSN">Include HSN Codes</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeMapping" defaultChecked />
                    <Label htmlFor="includeMapping">Include Account Mapping</Label>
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
                Export Configuration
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

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-semibold">GST Rate</th>
                        <th className="text-left py-3 px-4 font-semibold">CGST</th>
                        <th className="text-left py-3 px-4 font-semibold">SGST</th>
                        <th className="text-left py-3 px-4 font-semibold">IGST</th>
                        <th className="text-left py-3 px-4 font-semibold">UTGST</th>
                        <th className="text-left py-3 px-4 font-semibold">Description</th>
                        <th className="text-left py-3 px-4 font-semibold">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {gstRates.map((rate, index) => (
                        <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                          <td className="py-3 px-4 font-mono">{rate.rate}%</td>
                          <td className="py-3 px-4 font-mono">{rate.cgst}%</td>
                          <td className="py-3 px-4 font-mono">{rate.sgst}%</td>
                          <td className="py-3 px-4 font-mono">{rate.igst}%</td>
                          <td className="py-3 px-4 font-mono">{rate.utgst}%</td>
                          <td className="py-3 px-4">{rate.description}</td>
                          <td className="py-3 px-4">{getStatusBadge(rate.status)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* HSN Codes Tab */}
          <TabsContent value="hsn" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Hash className="h-5 w-5 text-blue-600" />
                  HSN Code Management
                </CardTitle>
                <CardDescription>
                  Manage HSN codes for different goods and services
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between items-center mb-4">
                  <div className="flex gap-2 items-center">
              <Button onClick={() => setShowAddHSN(true)}>
                      <Plus className="h-4 w-4 mr-2" />
                      Add HSN Code
                    </Button>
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
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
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
  const [showAddHSN, setShowAddHSN] = useState(false)
  const [showBulkConfig, setShowBulkConfig] = useState(false)
  const [showExport, setShowExport] = useState(false)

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

  const handleAddRate = () => {
    setGSTRates([...gstRates, newRate])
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

  const handleAddHSN = () => {
    setHSNCodes([...hsnCodes, newHSN])
    setNewHSN({
      code: '',
      description: '',
      gstRate: 18,
      status: 'Active'
    })
    setShowAddHSN(false)
  }

  const handleBulkConfig = () => {
    // Apply bulk configuration logic here
    console.log('Applying bulk configuration:', bulkConfig)
    setShowBulkConfig(false)
  }

  
  const handleUploadclassNameh4w4mr2ImportHSNCodes = () => {
    console.log('<Upload className="h-4 w-4 mr-2" />
                      Import HSN Codes clicked');
    // TODO: Implement <Upload className="h-4 w-4 mr-2" />
                      Import HSN Codes functionality
  };
return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                <Percent className="h-8 w-8 text-orange-600" />
                GST Configuration
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                📊 Financial Management &gt; ⚙️ Settings &gt; 🧾 GST Configuration
              </p>
            </div>
            <div className="flex gap-2 items-center">
              <Button variant="outline" onClick={() => setShowExport(true)}>
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              <Button className="bg-orange-600 hover:bg-orange-700 text-white">
                <Save className="h-4 w-4 mr-2" />
                Save Settings
              </Button>
            </div>
          </div>
        </div>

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
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5 text-gray-500" />
                  GST Settings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="gstNumber">GST Registration Number</Label>
                    <Input
                      id="gstNumber"
                      value={gstSettings.gstNumber}
                      onChange={(e) => setGSTSettings({...gstSettings, gstNumber: e.target.value})}
                    />
                  </div>
                  <div>
                    <Label htmlFor="companyName">Company Name</Label>
                    <Input
                      id="companyName"
                      value={gstSettings.companyName}
                      onChange={(e) => setGSTSettings({...gstSettings, companyName: e.target.value})}
                    />
                  </div>
                  <div>
                    <Label htmlFor="gstRegistrationDate">GST Registration Date</Label>
                    <Input
                      id="gstRegistrationDate"
                      type="date"
                      value={gstSettings.gstRegistrationDate}
                      onChange={(e) => setGSTSettings({...gstSettings, gstRegistrationDate: e.target.value})}
                    />
                  </div>
                  <div>
                    <Label htmlFor="gstStatus">GST Status</Label>
                    <Select value={gstSettings.gstStatus} onValueChange={(value) => setGSTSettings({...gstSettings, gstStatus: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Active">Active</SelectItem>
                        <SelectItem value="Inactive">Inactive</SelectItem>
                        <SelectItem value="Suspended">Suspended</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="returnFilingFrequency">Return Filing Frequency</Label>
                    <Select value={gstSettings.returnFilingFrequency} onValueChange={(value) => setGSTSettings({...gstSettings, returnFilingFrequency: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Monthly">Monthly</SelectItem>
                        <SelectItem value="Quarterly">Quarterly</SelectItem>
                        <SelectItem value="Annually">Annually</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="returnFilingDueDate">Return Filing Due Date</Label>
                    <Input
                      id="returnFilingDueDate"
                      value={gstSettings.returnFilingDueDate}
                      onChange={(e) => setGSTSettings({...gstSettings, returnFilingDueDate: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold">Default GST Rates</h4>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div>
                      <Label htmlFor="defaultCGST">CGST (%)</Label>
                      <Input
                        id="defaultCGST"
                        type="number"
                        value={gstSettings.defaultCGST}
                        onChange={(e) => setGSTSettings({...gstSettings, defaultCGST: parseFloat(e.target.value)})}
                      />
                    </div>
                    <div>
                      <Label htmlFor="defaultSGST">SGST (%)</Label>
                      <Input
                        id="defaultSGST"
                        type="number"
                        value={gstSettings.defaultSGST}
                        onChange={(e) => setGSTSettings({...gstSettings, defaultSGST: parseFloat(e.target.value)})}
                      />
                    </div>
                    <div>
                      <Label htmlFor="defaultIGST">IGST (%)</Label>
                      <Input
                        id="defaultIGST"
                        type="number"
                        value={gstSettings.defaultIGST}
                        onChange={(e) => setGSTSettings({...gstSettings, defaultIGST: parseFloat(e.target.value)})}
                      />
                    </div>
                    <div>
                      <Label htmlFor="defaultUTGST">UTGST (%)</Label>
                      <Input
                        id="defaultUTGST"
                        type="number"
                        value={gstSettings.defaultUTGST}
                        onChange={(e) => setGSTSettings({...gstSettings, defaultUTGST: parseFloat(e.target.value)})}
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* GST Rates Tab */}
          <TabsContent value="rates" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Percent className="h-5 w-5 text-orange-600" />
                  GST Rate Configuration
                </CardTitle>
                <CardDescription>
                  Manage GST rates for different types of goods and services
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between items-center mb-4">
                  <div className="flex gap-2 items-center">
              <Button onClick={() => setShowAddRate(true)}>
                      <Plus className="h-4 w-4 mr-2" />
                      Add New Rate
                    </Button>
                    <Button variant="outline">
                      <Edit className="h-4 w-4 mr-2" />
                      Edit Rate
                    </Button>
                    <Button variant="outline" className="text-red-600">
                      <Trash2 className="h-4 w-4 mr-2" />
                      Delete Rate
                    </Button>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-semibold">GST Rate</th>
                        <th className="text-left py-3 px-4 font-semibold">CGST</th>
                        <th className="text-left py-3 px-4 font-semibold">SGST</th>
                        <th className="text-left py-3 px-4 font-semibold">IGST</th>
                        <th className="text-left py-3 px-4 font-semibold">UTGST</th>
                        <th className="text-left py-3 px-4 font-semibold">Description</th>
                        <th className="text-left py-3 px-4 font-semibold">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {gstRates.map((rate, index) => (
                        <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                          <td className="py-3 px-4 font-mono">{rate.rate}%</td>
                          <td className="py-3 px-4 font-mono">{rate.cgst}%</td>
                          <td className="py-3 px-4 font-mono">{rate.sgst}%</td>
                          <td className="py-3 px-4 font-mono">{rate.igst}%</td>
                          <td className="py-3 px-4 font-mono">{rate.utgst}%</td>
                          <td className="py-3 px-4">{rate.description}</td>
                          <td className="py-3 px-4">{getStatusBadge(rate.status)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* HSN Codes Tab */}
          <TabsContent value="hsn" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Hash className="h-5 w-5 text-blue-600" />
                  HSN Code Management
                </CardTitle>
                <CardDescription>
                  Manage HSN codes for different goods and services
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between items-center mb-4">
                  <div className="flex gap-2 items-center">
              <Button onClick={() => setShowAddHSN(true)}>
                      <Plus className="h-4 w-4 mr-2" />
                      Add HSN Code
                    </Button>
                    <Buttonvariant="outline" onClick={handleUploadclassNameh4w4mr2ImportHSNCodes}>
                      <Upload className="h-4 w-4 mr-2" />
                      Import HSN Codes
                    </Button>
                    <Button variant="outline">
                      <Search className="h-4 w-4 mr-2" />
                      Search HSN
                    </Button>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-semibold">HSN Code</th>
                        <th className="text-left py-3 px-4 font-semibold">Description</th>
                        <th className="text-left py-3 px-4 font-semibold">GST Rate</th>
                        <th className="text-left py-3 px-4 font-semibold">Status</th>
                        <th className="text-left py-3 px-4 font-semibold">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {hsnCodes.map((hsn, index) => (
                        <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                          <td className="py-3 px-4 font-mono">{hsn.code}</td>
                          <td className="py-3 px-4">{hsn.description}</td>
                          <td className="py-3 px-4 font-mono">{hsn.gstRate}%</td>
                          <td className="py-3 px-4">{getStatusBadge(hsn.status)}</td>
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
              </CardContent>
            </Card>
          </TabsContent>

          {/* Account Mapping Tab */}
          <TabsContent value="mapping" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Database className="h-5 w-5 text-purple-600" />
                  Account-GST Mapping
                </CardTitle>
                <CardDescription>
                  Map accounts to GST rates and HSN codes
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between items-center mb-4">
                  <div className="flex gap-2 items-center">
              <Button onClick={() => setShowBulkConfig(true)}>
                      <Settings className="h-4 w-4 mr-2" />
                      Bulk Configuration
                    </Button>
                    <Button variant="outline">
                      <Search className="h-4 w-4 mr-2" />
                      Search Accounts
                    </Button>
                    <Button variant="outline">
                      <Download className="h-4 w-4 mr-2" />
                      Export Mapping
                    </Button>
                    <Button variant="outline">
                      <RefreshCw className="h-4 w-4 mr-2" />
                      Refresh
                    </Button>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-semibold">Account Code</th>
                        <th className="text-left py-3 px-4 font-semibold">Account Name</th>
                        <th className="text-left py-3 px-4 font-semibold">GST Applicable</th>
                        <th className="text-left py-3 px-4 font-semibold">GST Rate</th>
                        <th className="text-left py-3 px-4 font-semibold">HSN Code</th>
                      </tr>
                    </thead>
                    <tbody>
                      {accountMapping.map((account, index) => (
                        <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                          <td className="py-3 px-4 font-mono">{account.code}</td>
                          <td className="py-3 px-4">{account.name}</td>
                          <td className="py-3 px-4">
                            {account.gstApplicable ? (
                              <Badge className="bg-green-100 text-green-800">Yes</Badge>
                            ) : (
                              <Badge className="bg-gray-100 text-gray-800">No</Badge>
                            )}
                          </td>
                          <td className="py-3 px-4 font-mono">
                            {account.gstApplicable ? `${account.gstRate}%` : 'N/A'}
                          </td>
                          <td className="py-3 px-4 font-mono">
                            {account.gstApplicable ? account.hsnCode : 'N/A'}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>

            {/* GST Summary */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <PieChart className="h-5 w-5 text-green-600" />
                  GST Summary
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">
                      {accountMapping.length}
                    </div>
                    <div className="text-sm text-gray-600">Total Accounts</div>
                  </div>
                  <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">
                      {accountMapping.filter(a => a.gstApplicable).length}
                    </div>
                    <div className="text-sm text-gray-600">GST Applicable</div>
                  </div>
                  <div className="text-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <div className="text-2xl font-bold text-gray-600">
                      {accountMapping.filter(a => !a.gstApplicable).length}
                    </div>
                    <div className="text-sm text-gray-600">Non-GST Accounts</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Add Rate Dialog */}
        <Dialog open={showAddRate} onOpenChange={setShowAddRate}>
          <DialogContent className="max-w-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Plus className="h-5 w-5 text-orange-600" />
                Add New GST Rate
              </DialogTitle>
              <DialogDescription>
                Add a new GST rate configuration
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="rate">GST Rate (%)</Label>
                  <Input
                    id="rate"
                    type="number"
                    value={newRate.rate}
                    onChange={(e) => setNewRate({...newRate, rate: parseFloat(e.target.value)})}
                  />
                </div>
                <div>
                  <Label htmlFor="description">Description</Label>
                  <Input
                    id="description"
                    value={newRate.description}
                    onChange={(e) => setNewRate({...newRate, description: e.target.value})}
                  />
                </div>
                <div>
                  <Label htmlFor="cgst">CGST (%)</Label>
                  <Input
                    id="cgst"
                    type="number"
                    value={newRate.cgst}
                    onChange={(e) => setNewRate({...newRate, cgst: parseFloat(e.target.value)})}
                  />
                </div>
                <div>
                  <Label htmlFor="sgst">SGST (%)</Label>
                  <Input
                    id="sgst"
                    type="number"
                    value={newRate.sgst}
                    onChange={(e) => setNewRate({...newRate, sgst: parseFloat(e.target.value)})}
                  />
                </div>
                <div>
                  <Label htmlFor="igst">IGST (%)</Label>
                  <Input
                    id="igst"
                    type="number"
                    value={newRate.igst}
                    onChange={(e) => setNewRate({...newRate, igst: parseFloat(e.target.value)})}
                  />
                </div>
                <div>
                  <Label htmlFor="utgst">UTGST (%)</Label>
                  <Input
                    id="utgst"
                    type="number"
                    value={newRate.utgst}
                    onChange={(e) => setNewRate({...newRate, utgst: parseFloat(e.target.value)})}
                  />
                </div>
              </div>
            </div>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowAddRate(false)}>
                Cancel
              </Button>
              <Button onClick={handleAddRate}>
                <Plus className="h-4 w-4 mr-2" />
                Add Rate
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Add HSN Dialog */}
        <Dialog open={showAddHSN} onOpenChange={setShowAddHSN}>
          <DialogContent className="max-w-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Plus className="h-5 w-5 text-blue-600" />
                Add New HSN Code
              </DialogTitle>
              <DialogDescription>
                Add a new HSN code for goods and services
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="hsnCode">HSN Code</Label>
                  <Input
                    id="hsnCode"
                    value={newHSN.code}
                    onChange={(e) => setNewHSN({...newHSN, code: e.target.value})}
                    placeholder="9987"
                  />
                </div>
                <div>
                  <Label htmlFor="hsnGstRate">GST Rate (%)</Label>
                  <Input
                    id="hsnGstRate"
                    type="number"
                    value={newHSN.gstRate}
                    onChange={(e) => setNewHSN({...newHSN, gstRate: parseFloat(e.target.value)})}
                  />
                </div>
                <div className="md:col-span-2">
                  <Label htmlFor="hsnDescription">Description</Label>
                  <Input
                    id="hsnDescription"
                    value={newHSN.description}
                    onChange={(e) => setNewHSN({...newHSN, description: e.target.value})}
                    placeholder="Business Support Services"
                  />
                </div>
              </div>
            </div>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowAddHSN(false)}>
                Cancel
              </Button>
              <Button onClick={handleAddHSN}>
                <Plus className="h-4 w-4 mr-2" />
                Add HSN Code
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Bulk Configuration Dialog */}
        <Dialog open={showBulkConfig} onOpenChange={setShowBulkConfig}>
          <DialogContent className="max-w-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5 text-purple-600" />
                Bulk GST Configuration
              </DialogTitle>
              <DialogDescription>
                Apply GST settings to multiple accounts at once
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div>
                <Label htmlFor="defaultGSTRate">Default GST Rate (%)</Label>
                <Select value={bulkConfig.defaultGSTRate.toString()} onValueChange={(value) => setBulkConfig({...bulkConfig, defaultGSTRate: parseFloat(value)})}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="0">0%</SelectItem>
                    <SelectItem value="5">5%</SelectItem>
                    <SelectItem value="12">12%</SelectItem>
                    <SelectItem value="18">18%</SelectItem>
                    <SelectItem value="28">28%</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <Label htmlFor="defaultHSNCode">Default HSN Code</Label>
                <Input
                  id="defaultHSNCode"
                  value={bulkConfig.defaultHSNCode}
                  onChange={(e) => setBulkConfig({...bulkConfig, defaultHSNCode: e.target.value})}
                  placeholder="9987"
                />
              </div>
              
              <div className="space-y-2">
                <Label>Apply to:</Label>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      id="applyToSales" 
                      checked={bulkConfig.applyToSales}
                      onCheckedChange={(checked) => setBulkConfig({...bulkConfig, applyToSales: checked as boolean})}
                    />
                    <Label htmlFor="applyToSales">Sales Accounts</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      id="applyToPurchase" 
                      checked={bulkConfig.applyToPurchase}
                      onCheckedChange={(checked) => setBulkConfig({...bulkConfig, applyToPurchase: checked as boolean})}
                    />
                    <Label htmlFor="applyToPurchase">Purchase Accounts</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      id="applyToExpenses" 
                      checked={bulkConfig.applyToExpenses}
                      onCheckedChange={(checked) => setBulkConfig({...bulkConfig, applyToExpenses: checked as boolean})}
                    />
                    <Label htmlFor="applyToExpenses">Expense Accounts</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      id="applyToAssets" 
                      checked={bulkConfig.applyToAssets}
                      onCheckedChange={(checked) => setBulkConfig({...bulkConfig, applyToAssets: checked as boolean})}
                    />
                    <Label htmlFor="applyToAssets">Asset Accounts</Label>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowBulkConfig(false)}>
                Cancel
              </Button>
              <Button onClick={handleBulkConfig}>
                <Settings className="h-4 w-4 mr-2" />
                Apply Changes
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Export Dialog */}
        <Dialog open={showExport} onOpenChange={setShowExport}>
          <DialogContent className="max-w-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Download className="h-5 w-5 text-orange-600" />
                Export GST Configuration
              </DialogTitle>
              <DialogDescription>
                Choose export format and options for your GST configuration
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
                    <Checkbox id="includeSettings" defaultChecked />
                    <Label htmlFor="includeSettings">Include GST Settings</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeRates" defaultChecked />
                    <Label htmlFor="includeRates">Include GST Rates</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeHSN" defaultChecked />
                    <Label htmlFor="includeHSN">Include HSN Codes</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeMapping" defaultChecked />
                    <Label htmlFor="includeMapping">Include Account Mapping</Label>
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
                Export Configuration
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
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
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
  const [showAddHSN, setShowAddHSN] = useState(false)
  const [showBulkConfig, setShowBulkConfig] = useState(false)
  const [showExport, setShowExport] = useState(false)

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

  const handleAddRate = () => {
    setGSTRates([...gstRates, newRate])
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

  const handleAddHSN = () => {
    setHSNCodes([...hsnCodes, newHSN])
    setNewHSN({
      code: '',
      description: '',
      gstRate: 18,
      status: 'Active'
    })
    setShowAddHSN(false)
  }

  const handleBulkConfig = () => {
    // Apply bulk configuration logic here
    console.log('Applying bulk configuration:', bulkConfig)
    setShowBulkConfig(false)
  }

  
  const handleSearchclassNameh4w4mr2SearchHSN = () => {
    console.log('<Search className="h-4 w-4 mr-2" />
                      Search HSN clicked');
    // TODO: Implement <Search className="h-4 w-4 mr-2" />
                      Search HSN functionality
  };
return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                <Percent className="h-8 w-8 text-orange-600" />
                GST Configuration
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                📊 Financial Management &gt; ⚙️ Settings &gt; 🧾 GST Configuration
              </p>
            </div>
            <div className="flex gap-2 items-center">
              <Button variant="outline" onClick={() => setShowExport(true)}>
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              <Button className="bg-orange-600 hover:bg-orange-700 text-white">
                <Save className="h-4 w-4 mr-2" />
                Save Settings
              </Button>
            </div>
          </div>
        </div>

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
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5 text-gray-500" />
                  GST Settings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="gstNumber">GST Registration Number</Label>
                    <Input
                      id="gstNumber"
                      value={gstSettings.gstNumber}
                      onChange={(e) => setGSTSettings({...gstSettings, gstNumber: e.target.value})}
                    />
                  </div>
                  <div>
                    <Label htmlFor="companyName">Company Name</Label>
                    <Input
                      id="companyName"
                      value={gstSettings.companyName}
                      onChange={(e) => setGSTSettings({...gstSettings, companyName: e.target.value})}
                    />
                  </div>
                  <div>
                    <Label htmlFor="gstRegistrationDate">GST Registration Date</Label>
                    <Input
                      id="gstRegistrationDate"
                      type="date"
                      value={gstSettings.gstRegistrationDate}
                      onChange={(e) => setGSTSettings({...gstSettings, gstRegistrationDate: e.target.value})}
                    />
                  </div>
                  <div>
                    <Label htmlFor="gstStatus">GST Status</Label>
                    <Select value={gstSettings.gstStatus} onValueChange={(value) => setGSTSettings({...gstSettings, gstStatus: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Active">Active</SelectItem>
                        <SelectItem value="Inactive">Inactive</SelectItem>
                        <SelectItem value="Suspended">Suspended</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="returnFilingFrequency">Return Filing Frequency</Label>
                    <Select value={gstSettings.returnFilingFrequency} onValueChange={(value) => setGSTSettings({...gstSettings, returnFilingFrequency: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Monthly">Monthly</SelectItem>
                        <SelectItem value="Quarterly">Quarterly</SelectItem>
                        <SelectItem value="Annually">Annually</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="returnFilingDueDate">Return Filing Due Date</Label>
                    <Input
                      id="returnFilingDueDate"
                      value={gstSettings.returnFilingDueDate}
                      onChange={(e) => setGSTSettings({...gstSettings, returnFilingDueDate: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold">Default GST Rates</h4>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div>
                      <Label htmlFor="defaultCGST">CGST (%)</Label>
                      <Input
                        id="defaultCGST"
                        type="number"
                        value={gstSettings.defaultCGST}
                        onChange={(e) => setGSTSettings({...gstSettings, defaultCGST: parseFloat(e.target.value)})}
                      />
                    </div>
                    <div>
                      <Label htmlFor="defaultSGST">SGST (%)</Label>
                      <Input
                        id="defaultSGST"
                        type="number"
                        value={gstSettings.defaultSGST}
                        onChange={(e) => setGSTSettings({...gstSettings, defaultSGST: parseFloat(e.target.value)})}
                      />
                    </div>
                    <div>
                      <Label htmlFor="defaultIGST">IGST (%)</Label>
                      <Input
                        id="defaultIGST"
                        type="number"
                        value={gstSettings.defaultIGST}
                        onChange={(e) => setGSTSettings({...gstSettings, defaultIGST: parseFloat(e.target.value)})}
                      />
                    </div>
                    <div>
                      <Label htmlFor="defaultUTGST">UTGST (%)</Label>
                      <Input
                        id="defaultUTGST"
                        type="number"
                        value={gstSettings.defaultUTGST}
                        onChange={(e) => setGSTSettings({...gstSettings, defaultUTGST: parseFloat(e.target.value)})}
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* GST Rates Tab */}
          <TabsContent value="rates" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Percent className="h-5 w-5 text-orange-600" />
                  GST Rate Configuration
                </CardTitle>
                <CardDescription>
                  Manage GST rates for different types of goods and services
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between items-center mb-4">
                  <div className="flex gap-2 items-center">
              <Button onClick={() => setShowAddRate(true)}>
                      <Plus className="h-4 w-4 mr-2" />
                      Add New Rate
                    </Button>
                    <Button variant="outline">
                      <Edit className="h-4 w-4 mr-2" />
                      Edit Rate
                    </Button>
                    <Button variant="outline" className="text-red-600">
                      <Trash2 className="h-4 w-4 mr-2" />
                      Delete Rate
                    </Button>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-semibold">GST Rate</th>
                        <th className="text-left py-3 px-4 font-semibold">CGST</th>
                        <th className="text-left py-3 px-4 font-semibold">SGST</th>
                        <th className="text-left py-3 px-4 font-semibold">IGST</th>
                        <th className="text-left py-3 px-4 font-semibold">UTGST</th>
                        <th className="text-left py-3 px-4 font-semibold">Description</th>
                        <th className="text-left py-3 px-4 font-semibold">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {gstRates.map((rate, index) => (
                        <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                          <td className="py-3 px-4 font-mono">{rate.rate}%</td>
                          <td className="py-3 px-4 font-mono">{rate.cgst}%</td>
                          <td className="py-3 px-4 font-mono">{rate.sgst}%</td>
                          <td className="py-3 px-4 font-mono">{rate.igst}%</td>
                          <td className="py-3 px-4 font-mono">{rate.utgst}%</td>
                          <td className="py-3 px-4">{rate.description}</td>
                          <td className="py-3 px-4">{getStatusBadge(rate.status)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* HSN Codes Tab */}
          <TabsContent value="hsn" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Hash className="h-5 w-5 text-blue-600" />
                  HSN Code Management
                </CardTitle>
                <CardDescription>
                  Manage HSN codes for different goods and services
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between items-center mb-4">
                  <div className="flex gap-2 items-center">
              <Button onClick={() => setShowAddHSN(true)}>
                      <Plus className="h-4 w-4 mr-2" />
                      Add HSN Code
                    </Button>
                    <Button variant="outline">
                      <Upload className="h-4 w-4 mr-2" />
                      Import HSN Codes
                    </Button>
                    <Buttonvariant="outline" onClick={handleSearchclassNameh4w4mr2SearchHSN}>
                      <Search className="h-4 w-4 mr-2" />
                      Search HSN
                    </Button>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-semibold">HSN Code</th>
                        <th className="text-left py-3 px-4 font-semibold">Description</th>
                        <th className="text-left py-3 px-4 font-semibold">GST Rate</th>
                        <th className="text-left py-3 px-4 font-semibold">Status</th>
                        <th className="text-left py-3 px-4 font-semibold">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {hsnCodes.map((hsn, index) => (
                        <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                          <td className="py-3 px-4 font-mono">{hsn.code}</td>
                          <td className="py-3 px-4">{hsn.description}</td>
                          <td className="py-3 px-4 font-mono">{hsn.gstRate}%</td>
                          <td className="py-3 px-4">{getStatusBadge(hsn.status)}</td>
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
              </CardContent>
            </Card>
          </TabsContent>

          {/* Account Mapping Tab */}
          <TabsContent value="mapping" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Database className="h-5 w-5 text-purple-600" />
                  Account-GST Mapping
                </CardTitle>
                <CardDescription>
                  Map accounts to GST rates and HSN codes
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between items-center mb-4">
                  <div className="flex gap-2 items-center">
              <Button onClick={() => setShowBulkConfig(true)}>
                      <Settings className="h-4 w-4 mr-2" />
                      Bulk Configuration
                    </Button>
                    <Button variant="outline">
                      <Search className="h-4 w-4 mr-2" />
                      Search Accounts
                    </Button>
                    <Button variant="outline">
                      <Download className="h-4 w-4 mr-2" />
                      Export Mapping
                    </Button>
                    <Button variant="outline">
                      <RefreshCw className="h-4 w-4 mr-2" />
                      Refresh
                    </Button>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-semibold">Account Code</th>
                        <th className="text-left py-3 px-4 font-semibold">Account Name</th>
                        <th className="text-left py-3 px-4 font-semibold">GST Applicable</th>
                        <th className="text-left py-3 px-4 font-semibold">GST Rate</th>
                        <th className="text-left py-3 px-4 font-semibold">HSN Code</th>
                      </tr>
                    </thead>
                    <tbody>
                      {accountMapping.map((account, index) => (
                        <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                          <td className="py-3 px-4 font-mono">{account.code}</td>
                          <td className="py-3 px-4">{account.name}</td>
                          <td className="py-3 px-4">
                            {account.gstApplicable ? (
                              <Badge className="bg-green-100 text-green-800">Yes</Badge>
                            ) : (
                              <Badge className="bg-gray-100 text-gray-800">No</Badge>
                            )}
                          </td>
                          <td className="py-3 px-4 font-mono">
                            {account.gstApplicable ? `${account.gstRate}%` : 'N/A'}
                          </td>
                          <td className="py-3 px-4 font-mono">
                            {account.gstApplicable ? account.hsnCode : 'N/A'}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>

            {/* GST Summary */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <PieChart className="h-5 w-5 text-green-600" />
                  GST Summary
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">
                      {accountMapping.length}
                    </div>
                    <div className="text-sm text-gray-600">Total Accounts</div>
                  </div>
                  <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">
                      {accountMapping.filter(a => a.gstApplicable).length}
                    </div>
                    <div className="text-sm text-gray-600">GST Applicable</div>
                  </div>
                  <div className="text-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <div className="text-2xl font-bold text-gray-600">
                      {accountMapping.filter(a => !a.gstApplicable).length}
                    </div>
                    <div className="text-sm text-gray-600">Non-GST Accounts</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Add Rate Dialog */}
        <Dialog open={showAddRate} onOpenChange={setShowAddRate}>
          <DialogContent className="max-w-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Plus className="h-5 w-5 text-orange-600" />
                Add New GST Rate
              </DialogTitle>
              <DialogDescription>
                Add a new GST rate configuration
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="rate">GST Rate (%)</Label>
                  <Input
                    id="rate"
                    type="number"
                    value={newRate.rate}
                    onChange={(e) => setNewRate({...newRate, rate: parseFloat(e.target.value)})}
                  />
                </div>
                <div>
                  <Label htmlFor="description">Description</Label>
                  <Input
                    id="description"
                    value={newRate.description}
                    onChange={(e) => setNewRate({...newRate, description: e.target.value})}
                  />
                </div>
                <div>
                  <Label htmlFor="cgst">CGST (%)</Label>
                  <Input
                    id="cgst"
                    type="number"
                    value={newRate.cgst}
                    onChange={(e) => setNewRate({...newRate, cgst: parseFloat(e.target.value)})}
                  />
                </div>
                <div>
                  <Label htmlFor="sgst">SGST (%)</Label>
                  <Input
                    id="sgst"
                    type="number"
                    value={newRate.sgst}
                    onChange={(e) => setNewRate({...newRate, sgst: parseFloat(e.target.value)})}
                  />
                </div>
                <div>
                  <Label htmlFor="igst">IGST (%)</Label>
                  <Input
                    id="igst"
                    type="number"
                    value={newRate.igst}
                    onChange={(e) => setNewRate({...newRate, igst: parseFloat(e.target.value)})}
                  />
                </div>
                <div>
                  <Label htmlFor="utgst">UTGST (%)</Label>
                  <Input
                    id="utgst"
                    type="number"
                    value={newRate.utgst}
                    onChange={(e) => setNewRate({...newRate, utgst: parseFloat(e.target.value)})}
                  />
                </div>
              </div>
            </div>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowAddRate(false)}>
                Cancel
              </Button>
              <Button onClick={handleAddRate}>
                <Plus className="h-4 w-4 mr-2" />
                Add Rate
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Add HSN Dialog */}
        <Dialog open={showAddHSN} onOpenChange={setShowAddHSN}>
          <DialogContent className="max-w-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Plus className="h-5 w-5 text-blue-600" />
                Add New HSN Code
              </DialogTitle>
              <DialogDescription>
                Add a new HSN code for goods and services
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="hsnCode">HSN Code</Label>
                  <Input
                    id="hsnCode"
                    value={newHSN.code}
                    onChange={(e) => setNewHSN({...newHSN, code: e.target.value})}
                    placeholder="9987"
                  />
                </div>
                <div>
                  <Label htmlFor="hsnGstRate">GST Rate (%)</Label>
                  <Input
                    id="hsnGstRate"
                    type="number"
                    value={newHSN.gstRate}
                    onChange={(e) => setNewHSN({...newHSN, gstRate: parseFloat(e.target.value)})}
                  />
                </div>
                <div className="md:col-span-2">
                  <Label htmlFor="hsnDescription">Description</Label>
                  <Input
                    id="hsnDescription"
                    value={newHSN.description}
                    onChange={(e) => setNewHSN({...newHSN, description: e.target.value})}
                    placeholder="Business Support Services"
                  />
                </div>
              </div>
            </div>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowAddHSN(false)}>
                Cancel
              </Button>
              <Button onClick={handleAddHSN}>
                <Plus className="h-4 w-4 mr-2" />
                Add HSN Code
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Bulk Configuration Dialog */}
        <Dialog open={showBulkConfig} onOpenChange={setShowBulkConfig}>
          <DialogContent className="max-w-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5 text-purple-600" />
                Bulk GST Configuration
              </DialogTitle>
              <DialogDescription>
                Apply GST settings to multiple accounts at once
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div>
                <Label htmlFor="defaultGSTRate">Default GST Rate (%)</Label>
                <Select value={bulkConfig.defaultGSTRate.toString()} onValueChange={(value) => setBulkConfig({...bulkConfig, defaultGSTRate: parseFloat(value)})}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="0">0%</SelectItem>
                    <SelectItem value="5">5%</SelectItem>
                    <SelectItem value="12">12%</SelectItem>
                    <SelectItem value="18">18%</SelectItem>
                    <SelectItem value="28">28%</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <Label htmlFor="defaultHSNCode">Default HSN Code</Label>
                <Input
                  id="defaultHSNCode"
                  value={bulkConfig.defaultHSNCode}
                  onChange={(e) => setBulkConfig({...bulkConfig, defaultHSNCode: e.target.value})}
                  placeholder="9987"
                />
              </div>
              
              <div className="space-y-2">
                <Label>Apply to:</Label>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      id="applyToSales" 
                      checked={bulkConfig.applyToSales}
                      onCheckedChange={(checked) => setBulkConfig({...bulkConfig, applyToSales: checked as boolean})}
                    />
                    <Label htmlFor="applyToSales">Sales Accounts</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      id="applyToPurchase" 
                      checked={bulkConfig.applyToPurchase}
                      onCheckedChange={(checked) => setBulkConfig({...bulkConfig, applyToPurchase: checked as boolean})}
                    />
                    <Label htmlFor="applyToPurchase">Purchase Accounts</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      id="applyToExpenses" 
                      checked={bulkConfig.applyToExpenses}
                      onCheckedChange={(checked) => setBulkConfig({...bulkConfig, applyToExpenses: checked as boolean})}
                    />
                    <Label htmlFor="applyToExpenses">Expense Accounts</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      id="applyToAssets" 
                      checked={bulkConfig.applyToAssets}
                      onCheckedChange={(checked) => setBulkConfig({...bulkConfig, applyToAssets: checked as boolean})}
                    />
                    <Label htmlFor="applyToAssets">Asset Accounts</Label>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowBulkConfig(false)}>
                Cancel
              </Button>
              <Button onClick={handleBulkConfig}>
                <Settings className="h-4 w-4 mr-2" />
                Apply Changes
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Export Dialog */}
        <Dialog open={showExport} onOpenChange={setShowExport}>
          <DialogContent className="max-w-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Download className="h-5 w-5 text-orange-600" />
                Export GST Configuration
              </DialogTitle>
              <DialogDescription>
                Choose export format and options for your GST configuration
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
                    <Checkbox id="includeSettings" defaultChecked />
                    <Label htmlFor="includeSettings">Include GST Settings</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeRates" defaultChecked />
                    <Label htmlFor="includeRates">Include GST Rates</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeHSN" defaultChecked />
                    <Label htmlFor="includeHSN">Include HSN Codes</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeMapping" defaultChecked />
                    <Label htmlFor="includeMapping">Include Account Mapping</Label>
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
                Export Configuration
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

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-semibold">HSN Code</th>
                        <th className="text-left py-3 px-4 font-semibold">Description</th>
                        <th className="text-left py-3 px-4 font-semibold">GST Rate</th>
                        <th className="text-left py-3 px-4 font-semibold">Status</th>
                        <th className="text-left py-3 px-4 font-semibold">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {hsnCodes.map((hsn, index) => (
                        <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                          <td className="py-3 px-4 font-mono">{hsn.code}</td>
                          <td className="py-3 px-4">{hsn.description}</td>
                          <td className="py-3 px-4 font-mono">{hsn.gstRate}%</td>
                          <td className="py-3 px-4">{getStatusBadge(hsn.status)}</td>
                          <td className="py-3 px-4">
                            <div className="flex gap-2 items-center">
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
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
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
  const [showAddHSN, setShowAddHSN] = useState(false)
  const [showBulkConfig, setShowBulkConfig] = useState(false)
  const [showExport, setShowExport] = useState(false)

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

  const handleAddRate = () => {
    setGSTRates([...gstRates, newRate])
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

  const handleAddHSN = () => {
    setHSNCodes([...hsnCodes, newHSN])
    setNewHSN({
      code: '',
      description: '',
      gstRate: 18,
      status: 'Active'
    })
    setShowAddHSN(false)
  }

  const handleBulkConfig = () => {
    // Apply bulk configuration logic here
    console.log('Applying bulk configuration:', bulkConfig)
    setShowBulkConfig(false)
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
                <Percent className="h-8 w-8 text-orange-600" />
                GST Configuration
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                📊 Financial Management &gt; ⚙️ Settings &gt; 🧾 GST Configuration
              </p>
            </div>
            <div className="flex gap-2 items-center">
              <Button variant="outline" onClick={() => setShowExport(true)}>
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              <Button className="bg-orange-600 hover:bg-orange-700 text-white">
                <Save className="h-4 w-4 mr-2" />
                Save Settings
              </Button>
            </div>
          </div>
        </div>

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
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5 text-gray-500" />
                  GST Settings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="gstNumber">GST Registration Number</Label>
                    <Input
                      id="gstNumber"
                      value={gstSettings.gstNumber}
                      onChange={(e) => setGSTSettings({...gstSettings, gstNumber: e.target.value})}
                    />
                  </div>
                  <div>
                    <Label htmlFor="companyName">Company Name</Label>
                    <Input
                      id="companyName"
                      value={gstSettings.companyName}
                      onChange={(e) => setGSTSettings({...gstSettings, companyName: e.target.value})}
                    />
                  </div>
                  <div>
                    <Label htmlFor="gstRegistrationDate">GST Registration Date</Label>
                    <Input
                      id="gstRegistrationDate"
                      type="date"
                      value={gstSettings.gstRegistrationDate}
                      onChange={(e) => setGSTSettings({...gstSettings, gstRegistrationDate: e.target.value})}
                    />
                  </div>
                  <div>
                    <Label htmlFor="gstStatus">GST Status</Label>
                    <Select value={gstSettings.gstStatus} onValueChange={(value) => setGSTSettings({...gstSettings, gstStatus: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Active">Active</SelectItem>
                        <SelectItem value="Inactive">Inactive</SelectItem>
                        <SelectItem value="Suspended">Suspended</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="returnFilingFrequency">Return Filing Frequency</Label>
                    <Select value={gstSettings.returnFilingFrequency} onValueChange={(value) => setGSTSettings({...gstSettings, returnFilingFrequency: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Monthly">Monthly</SelectItem>
                        <SelectItem value="Quarterly">Quarterly</SelectItem>
                        <SelectItem value="Annually">Annually</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="returnFilingDueDate">Return Filing Due Date</Label>
                    <Input
                      id="returnFilingDueDate"
                      value={gstSettings.returnFilingDueDate}
                      onChange={(e) => setGSTSettings({...gstSettings, returnFilingDueDate: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold">Default GST Rates</h4>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div>
                      <Label htmlFor="defaultCGST">CGST (%)</Label>
                      <Input
                        id="defaultCGST"
                        type="number"
                        value={gstSettings.defaultCGST}
                        onChange={(e) => setGSTSettings({...gstSettings, defaultCGST: parseFloat(e.target.value)})}
                      />
                    </div>
                    <div>
                      <Label htmlFor="defaultSGST">SGST (%)</Label>
                      <Input
                        id="defaultSGST"
                        type="number"
                        value={gstSettings.defaultSGST}
                        onChange={(e) => setGSTSettings({...gstSettings, defaultSGST: parseFloat(e.target.value)})}
                      />
                    </div>
                    <div>
                      <Label htmlFor="defaultIGST">IGST (%)</Label>
                      <Input
                        id="defaultIGST"
                        type="number"
                        value={gstSettings.defaultIGST}
                        onChange={(e) => setGSTSettings({...gstSettings, defaultIGST: parseFloat(e.target.value)})}
                      />
                    </div>
                    <div>
                      <Label htmlFor="defaultUTGST">UTGST (%)</Label>
                      <Input
                        id="defaultUTGST"
                        type="number"
                        value={gstSettings.defaultUTGST}
                        onChange={(e) => setGSTSettings({...gstSettings, defaultUTGST: parseFloat(e.target.value)})}
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* GST Rates Tab */}
          <TabsContent value="rates" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Percent className="h-5 w-5 text-orange-600" />
                  GST Rate Configuration
                </CardTitle>
                <CardDescription>
                  Manage GST rates for different types of goods and services
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between items-center mb-4">
                  <div className="flex gap-2 items-center">
              <Button onClick={() => setShowAddRate(true)}>
                      <Plus className="h-4 w-4 mr-2" />
                      Add New Rate
                    </Button>
                    <Button variant="outline">
                      <Edit className="h-4 w-4 mr-2" />
                      Edit Rate
                    </Button>
                    <Button variant="outline" className="text-red-600">
                      <Trash2 className="h-4 w-4 mr-2" />
                      Delete Rate
                    </Button>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-semibold">GST Rate</th>
                        <th className="text-left py-3 px-4 font-semibold">CGST</th>
                        <th className="text-left py-3 px-4 font-semibold">SGST</th>
                        <th className="text-left py-3 px-4 font-semibold">IGST</th>
                        <th className="text-left py-3 px-4 font-semibold">UTGST</th>
                        <th className="text-left py-3 px-4 font-semibold">Description</th>
                        <th className="text-left py-3 px-4 font-semibold">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {gstRates.map((rate, index) => (
                        <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                          <td className="py-3 px-4 font-mono">{rate.rate}%</td>
                          <td className="py-3 px-4 font-mono">{rate.cgst}%</td>
                          <td className="py-3 px-4 font-mono">{rate.sgst}%</td>
                          <td className="py-3 px-4 font-mono">{rate.igst}%</td>
                          <td className="py-3 px-4 font-mono">{rate.utgst}%</td>
                          <td className="py-3 px-4">{rate.description}</td>
                          <td className="py-3 px-4">{getStatusBadge(rate.status)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* HSN Codes Tab */}
          <TabsContent value="hsn" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Hash className="h-5 w-5 text-blue-600" />
                  HSN Code Management
                </CardTitle>
                <CardDescription>
                  Manage HSN codes for different goods and services
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between items-center mb-4">
                  <div className="flex gap-2 items-center">
              <Button onClick={() => setShowAddHSN(true)}>
                      <Plus className="h-4 w-4 mr-2" />
                      Add HSN Code
                    </Button>
                    <Button variant="outline">
                      <Upload className="h-4 w-4 mr-2" />
                      Import HSN Codes
                    </Button>
                    <Button variant="outline">
                      <Search className="h-4 w-4 mr-2" />
                      Search HSN
                    </Button>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-semibold">HSN Code</th>
                        <th className="text-left py-3 px-4 font-semibold">Description</th>
                        <th className="text-left py-3 px-4 font-semibold">GST Rate</th>
                        <th className="text-left py-3 px-4 font-semibold">Status</th>
                        <th className="text-left py-3 px-4 font-semibold">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {hsnCodes.map((hsn, index) => (
                        <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                          <td className="py-3 px-4 font-mono">{hsn.code}</td>
                          <td className="py-3 px-4">{hsn.description}</td>
                          <td className="py-3 px-4 font-mono">{hsn.gstRate}%</td>
                          <td className="py-3 px-4">{getStatusBadge(hsn.status)}</td>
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
              </CardContent>
            </Card>
          </TabsContent>

          {/* Account Mapping Tab */}
          <TabsContent value="mapping" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Database className="h-5 w-5 text-purple-600" />
                  Account-GST Mapping
                </CardTitle>
                <CardDescription>
                  Map accounts to GST rates and HSN codes
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between items-center mb-4">
                  <div className="flex gap-2 items-center">
              <Button onClick={() => setShowBulkConfig(true)}>
                      <Settings className="h-4 w-4 mr-2" />
                      Bulk Configuration
                    </Button>
                    <Button variant="outline">
                      <Search className="h-4 w-4 mr-2" />
                      Search Accounts
                    </Button>
                    <Button variant="outline">
                      <Download className="h-4 w-4 mr-2" />
                      Export Mapping
                    </Button>
                    <Button variant="outline">
                      <RefreshCw className="h-4 w-4 mr-2" />
                      Refresh
                    </Button>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-semibold">Account Code</th>
                        <th className="text-left py-3 px-4 font-semibold">Account Name</th>
                        <th className="text-left py-3 px-4 font-semibold">GST Applicable</th>
                        <th className="text-left py-3 px-4 font-semibold">GST Rate</th>
                        <th className="text-left py-3 px-4 font-semibold">HSN Code</th>
                      </tr>
                    </thead>
                    <tbody>
                      {accountMapping.map((account, index) => (
                        <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                          <td className="py-3 px-4 font-mono">{account.code}</td>
                          <td className="py-3 px-4">{account.name}</td>
                          <td className="py-3 px-4">
                            {account.gstApplicable ? (
                              <Badge className="bg-green-100 text-green-800">Yes</Badge>
                            ) : (
                              <Badge className="bg-gray-100 text-gray-800">No</Badge>
                            )}
                          </td>
                          <td className="py-3 px-4 font-mono">
                            {account.gstApplicable ? `${account.gstRate}%` : 'N/A'}
                          </td>
                          <td className="py-3 px-4 font-mono">
                            {account.gstApplicable ? account.hsnCode : 'N/A'}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>

            {/* GST Summary */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <PieChart className="h-5 w-5 text-green-600" />
                  GST Summary
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">
                      {accountMapping.length}
                    </div>
                    <div className="text-sm text-gray-600">Total Accounts</div>
                  </div>
                  <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">
                      {accountMapping.filter(a => a.gstApplicable).length}
                    </div>
                    <div className="text-sm text-gray-600">GST Applicable</div>
                  </div>
                  <div className="text-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <div className="text-2xl font-bold text-gray-600">
                      {accountMapping.filter(a => !a.gstApplicable).length}
                    </div>
                    <div className="text-sm text-gray-600">Non-GST Accounts</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Add Rate Dialog */}
        <Dialog open={showAddRate} onOpenChange={setShowAddRate}>
          <DialogContent className="max-w-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Plus className="h-5 w-5 text-orange-600" />
                Add New GST Rate
              </DialogTitle>
              <DialogDescription>
                Add a new GST rate configuration
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="rate">GST Rate (%)</Label>
                  <Input
                    id="rate"
                    type="number"
                    value={newRate.rate}
                    onChange={(e) => setNewRate({...newRate, rate: parseFloat(e.target.value)})}
                  />
                </div>
                <div>
                  <Label htmlFor="description">Description</Label>
                  <Input
                    id="description"
                    value={newRate.description}
                    onChange={(e) => setNewRate({...newRate, description: e.target.value})}
                  />
                </div>
                <div>
                  <Label htmlFor="cgst">CGST (%)</Label>
                  <Input
                    id="cgst"
                    type="number"
                    value={newRate.cgst}
                    onChange={(e) => setNewRate({...newRate, cgst: parseFloat(e.target.value)})}
                  />
                </div>
                <div>
                  <Label htmlFor="sgst">SGST (%)</Label>
                  <Input
                    id="sgst"
                    type="number"
                    value={newRate.sgst}
                    onChange={(e) => setNewRate({...newRate, sgst: parseFloat(e.target.value)})}
                  />
                </div>
                <div>
                  <Label htmlFor="igst">IGST (%)</Label>
                  <Input
                    id="igst"
                    type="number"
                    value={newRate.igst}
                    onChange={(e) => setNewRate({...newRate, igst: parseFloat(e.target.value)})}
                  />
                </div>
                <div>
                  <Label htmlFor="utgst">UTGST (%)</Label>
                  <Input
                    id="utgst"
                    type="number"
                    value={newRate.utgst}
                    onChange={(e) => setNewRate({...newRate, utgst: parseFloat(e.target.value)})}
                  />
                </div>
              </div>
            </div>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowAddRate(false)}>
                Cancel
              </Button>
              <Button onClick={handleAddRate}>
                <Plus className="h-4 w-4 mr-2" />
                Add Rate
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Add HSN Dialog */}
        <Dialog open={showAddHSN} onOpenChange={setShowAddHSN}>
          <DialogContent className="max-w-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Plus className="h-5 w-5 text-blue-600" />
                Add New HSN Code
              </DialogTitle>
              <DialogDescription>
                Add a new HSN code for goods and services
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="hsnCode">HSN Code</Label>
                  <Input
                    id="hsnCode"
                    value={newHSN.code}
                    onChange={(e) => setNewHSN({...newHSN, code: e.target.value})}
                    placeholder="9987"
                  />
                </div>
                <div>
                  <Label htmlFor="hsnGstRate">GST Rate (%)</Label>
                  <Input
                    id="hsnGstRate"
                    type="number"
                    value={newHSN.gstRate}
                    onChange={(e) => setNewHSN({...newHSN, gstRate: parseFloat(e.target.value)})}
                  />
                </div>
                <div className="md:col-span-2">
                  <Label htmlFor="hsnDescription">Description</Label>
                  <Input
                    id="hsnDescription"
                    value={newHSN.description}
                    onChange={(e) => setNewHSN({...newHSN, description: e.target.value})}
                    placeholder="Business Support Services"
                  />
                </div>
              </div>
            </div>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowAddHSN(false)}>
                Cancel
              </Button>
              <Button onClick={handleAddHSN}>
                <Plus className="h-4 w-4 mr-2" />
                Add HSN Code
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Bulk Configuration Dialog */}
        <Dialog open={showBulkConfig} onOpenChange={setShowBulkConfig}>
          <DialogContent className="max-w-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5 text-purple-600" />
                Bulk GST Configuration
              </DialogTitle>
              <DialogDescription>
                Apply GST settings to multiple accounts at once
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div>
                <Label htmlFor="defaultGSTRate">Default GST Rate (%)</Label>
                <Select value={bulkConfig.defaultGSTRate.toString()} onValueChange={(value) => setBulkConfig({...bulkConfig, defaultGSTRate: parseFloat(value)})}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="0">0%</SelectItem>
                    <SelectItem value="5">5%</SelectItem>
                    <SelectItem value="12">12%</SelectItem>
                    <SelectItem value="18">18%</SelectItem>
                    <SelectItem value="28">28%</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <Label htmlFor="defaultHSNCode">Default HSN Code</Label>
                <Input
                  id="defaultHSNCode"
                  value={bulkConfig.defaultHSNCode}
                  onChange={(e) => setBulkConfig({...bulkConfig, defaultHSNCode: e.target.value})}
                  placeholder="9987"
                />
              </div>
              
              <div className="space-y-2">
                <Label>Apply to:</Label>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      id="applyToSales" 
                      checked={bulkConfig.applyToSales}
                      onCheckedChange={(checked) => setBulkConfig({...bulkConfig, applyToSales: checked as boolean})}
                    />
                    <Label htmlFor="applyToSales">Sales Accounts</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      id="applyToPurchase" 
                      checked={bulkConfig.applyToPurchase}
                      onCheckedChange={(checked) => setBulkConfig({...bulkConfig, applyToPurchase: checked as boolean})}
                    />
                    <Label htmlFor="applyToPurchase">Purchase Accounts</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      id="applyToExpenses" 
                      checked={bulkConfig.applyToExpenses}
                      onCheckedChange={(checked) => setBulkConfig({...bulkConfig, applyToExpenses: checked as boolean})}
                    />
                    <Label htmlFor="applyToExpenses">Expense Accounts</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      id="applyToAssets" 
                      checked={bulkConfig.applyToAssets}
                      onCheckedChange={(checked) => setBulkConfig({...bulkConfig, applyToAssets: checked as boolean})}
                    />
                    <Label htmlFor="applyToAssets">Asset Accounts</Label>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowBulkConfig(false)}>
                Cancel
              </Button>
              <Button onClick={handleBulkConfig}>
                <Settings className="h-4 w-4 mr-2" />
                Apply Changes
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Export Dialog */}
        <Dialog open={showExport} onOpenChange={setShowExport}>
          <DialogContent className="max-w-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Download className="h-5 w-5 text-orange-600" />
                Export GST Configuration
              </DialogTitle>
              <DialogDescription>
                Choose export format and options for your GST configuration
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
                    <Checkbox id="includeSettings" defaultChecked />
                    <Label htmlFor="includeSettings">Include GST Settings</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeRates" defaultChecked />
                    <Label htmlFor="includeRates">Include GST Rates</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeHSN" defaultChecked />
                    <Label htmlFor="includeHSN">Include HSN Codes</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeMapping" defaultChecked />
                    <Label htmlFor="includeMapping">Include Account Mapping</Label>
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
                Export Configuration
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
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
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
  const [showAddHSN, setShowAddHSN] = useState(false)
  const [showBulkConfig, setShowBulkConfig] = useState(false)
  const [showExport, setShowExport] = useState(false)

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

  const handleAddRate = () => {
    setGSTRates([...gstRates, newRate])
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

  const handleAddHSN = () => {
    setHSNCodes([...hsnCodes, newHSN])
    setNewHSN({
      code: '',
      description: '',
      gstRate: 18,
      status: 'Active'
    })
    setShowAddHSN(false)
  }

  const handleBulkConfig = () => {
    // Apply bulk configuration logic here
    console.log('Applying bulk configuration:', bulkConfig)
    setShowBulkConfig(false)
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
                <Percent className="h-8 w-8 text-orange-600" />
                GST Configuration
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                📊 Financial Management &gt; ⚙️ Settings &gt; 🧾 GST Configuration
              </p>
            </div>
            <div className="flex gap-2 items-center">
              <Button variant="outline" onClick={() => setShowExport(true)}>
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              <Button className="bg-orange-600 hover:bg-orange-700 text-white">
                <Save className="h-4 w-4 mr-2" />
                Save Settings
              </Button>
            </div>
          </div>
        </div>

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
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5 text-gray-500" />
                  GST Settings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="gstNumber">GST Registration Number</Label>
                    <Input
                      id="gstNumber"
                      value={gstSettings.gstNumber}
                      onChange={(e) => setGSTSettings({...gstSettings, gstNumber: e.target.value})}
                    />
                  </div>
                  <div>
                    <Label htmlFor="companyName">Company Name</Label>
                    <Input
                      id="companyName"
                      value={gstSettings.companyName}
                      onChange={(e) => setGSTSettings({...gstSettings, companyName: e.target.value})}
                    />
                  </div>
                  <div>
                    <Label htmlFor="gstRegistrationDate">GST Registration Date</Label>
                    <Input
                      id="gstRegistrationDate"
                      type="date"
                      value={gstSettings.gstRegistrationDate}
                      onChange={(e) => setGSTSettings({...gstSettings, gstRegistrationDate: e.target.value})}
                    />
                  </div>
                  <div>
                    <Label htmlFor="gstStatus">GST Status</Label>
                    <Select value={gstSettings.gstStatus} onValueChange={(value) => setGSTSettings({...gstSettings, gstStatus: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Active">Active</SelectItem>
                        <SelectItem value="Inactive">Inactive</SelectItem>
                        <SelectItem value="Suspended">Suspended</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="returnFilingFrequency">Return Filing Frequency</Label>
                    <Select value={gstSettings.returnFilingFrequency} onValueChange={(value) => setGSTSettings({...gstSettings, returnFilingFrequency: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Monthly">Monthly</SelectItem>
                        <SelectItem value="Quarterly">Quarterly</SelectItem>
                        <SelectItem value="Annually">Annually</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="returnFilingDueDate">Return Filing Due Date</Label>
                    <Input
                      id="returnFilingDueDate"
                      value={gstSettings.returnFilingDueDate}
                      onChange={(e) => setGSTSettings({...gstSettings, returnFilingDueDate: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold">Default GST Rates</h4>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div>
                      <Label htmlFor="defaultCGST">CGST (%)</Label>
                      <Input
                        id="defaultCGST"
                        type="number"
                        value={gstSettings.defaultCGST}
                        onChange={(e) => setGSTSettings({...gstSettings, defaultCGST: parseFloat(e.target.value)})}
                      />
                    </div>
                    <div>
                      <Label htmlFor="defaultSGST">SGST (%)</Label>
                      <Input
                        id="defaultSGST"
                        type="number"
                        value={gstSettings.defaultSGST}
                        onChange={(e) => setGSTSettings({...gstSettings, defaultSGST: parseFloat(e.target.value)})}
                      />
                    </div>
                    <div>
                      <Label htmlFor="defaultIGST">IGST (%)</Label>
                      <Input
                        id="defaultIGST"
                        type="number"
                        value={gstSettings.defaultIGST}
                        onChange={(e) => setGSTSettings({...gstSettings, defaultIGST: parseFloat(e.target.value)})}
                      />
                    </div>
                    <div>
                      <Label htmlFor="defaultUTGST">UTGST (%)</Label>
                      <Input
                        id="defaultUTGST"
                        type="number"
                        value={gstSettings.defaultUTGST}
                        onChange={(e) => setGSTSettings({...gstSettings, defaultUTGST: parseFloat(e.target.value)})}
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* GST Rates Tab */}
          <TabsContent value="rates" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Percent className="h-5 w-5 text-orange-600" />
                  GST Rate Configuration
                </CardTitle>
                <CardDescription>
                  Manage GST rates for different types of goods and services
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between items-center mb-4">
                  <div className="flex gap-2 items-center">
              <Button onClick={() => setShowAddRate(true)}>
                      <Plus className="h-4 w-4 mr-2" />
                      Add New Rate
                    </Button>
                    <Button variant="outline">
                      <Edit className="h-4 w-4 mr-2" />
                      Edit Rate
                    </Button>
                    <Button variant="outline" className="text-red-600">
                      <Trash2 className="h-4 w-4 mr-2" />
                      Delete Rate
                    </Button>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-semibold">GST Rate</th>
                        <th className="text-left py-3 px-4 font-semibold">CGST</th>
                        <th className="text-left py-3 px-4 font-semibold">SGST</th>
                        <th className="text-left py-3 px-4 font-semibold">IGST</th>
                        <th className="text-left py-3 px-4 font-semibold">UTGST</th>
                        <th className="text-left py-3 px-4 font-semibold">Description</th>
                        <th className="text-left py-3 px-4 font-semibold">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {gstRates.map((rate, index) => (
                        <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                          <td className="py-3 px-4 font-mono">{rate.rate}%</td>
                          <td className="py-3 px-4 font-mono">{rate.cgst}%</td>
                          <td className="py-3 px-4 font-mono">{rate.sgst}%</td>
                          <td className="py-3 px-4 font-mono">{rate.igst}%</td>
                          <td className="py-3 px-4 font-mono">{rate.utgst}%</td>
                          <td className="py-3 px-4">{rate.description}</td>
                          <td className="py-3 px-4">{getStatusBadge(rate.status)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* HSN Codes Tab */}
          <TabsContent value="hsn" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Hash className="h-5 w-5 text-blue-600" />
                  HSN Code Management
                </CardTitle>
                <CardDescription>
                  Manage HSN codes for different goods and services
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between items-center mb-4">
                  <div className="flex gap-2 items-center">
              <Button onClick={() => setShowAddHSN(true)}>
                      <Plus className="h-4 w-4 mr-2" />
                      Add HSN Code
                    </Button>
                    <Button variant="outline">
                      <Upload className="h-4 w-4 mr-2" />
                      Import HSN Codes
                    </Button>
                    <Button variant="outline">
                      <Search className="h-4 w-4 mr-2" />
                      Search HSN
                    </Button>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-semibold">HSN Code</th>
                        <th className="text-left py-3 px-4 font-semibold">Description</th>
                        <th className="text-left py-3 px-4 font-semibold">GST Rate</th>
                        <th className="text-left py-3 px-4 font-semibold">Status</th>
                        <th className="text-left py-3 px-4 font-semibold">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {hsnCodes.map((hsn, index) => (
                        <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                          <td className="py-3 px-4 font-mono">{hsn.code}</td>
                          <td className="py-3 px-4">{hsn.description}</td>
                          <td className="py-3 px-4 font-mono">{hsn.gstRate}%</td>
                          <td className="py-3 px-4">{getStatusBadge(hsn.status)}</td>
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
              </CardContent>
            </Card>
          </TabsContent>

          {/* Account Mapping Tab */}
          <TabsContent value="mapping" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Database className="h-5 w-5 text-purple-600" />
                  Account-GST Mapping
                </CardTitle>
                <CardDescription>
                  Map accounts to GST rates and HSN codes
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between items-center mb-4">
                  <div className="flex gap-2 items-center">
              <Button onClick={() => setShowBulkConfig(true)}>
                      <Settings className="h-4 w-4 mr-2" />
                      Bulk Configuration
                    </Button>
                    <Button variant="outline">
                      <Search className="h-4 w-4 mr-2" />
                      Search Accounts
                    </Button>
                    <Button variant="outline">
                      <Download className="h-4 w-4 mr-2" />
                      Export Mapping
                    </Button>
                    <Button variant="outline">
                      <RefreshCw className="h-4 w-4 mr-2" />
                      Refresh
                    </Button>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-semibold">Account Code</th>
                        <th className="text-left py-3 px-4 font-semibold">Account Name</th>
                        <th className="text-left py-3 px-4 font-semibold">GST Applicable</th>
                        <th className="text-left py-3 px-4 font-semibold">GST Rate</th>
                        <th className="text-left py-3 px-4 font-semibold">HSN Code</th>
                      </tr>
                    </thead>
                    <tbody>
                      {accountMapping.map((account, index) => (
                        <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                          <td className="py-3 px-4 font-mono">{account.code}</td>
                          <td className="py-3 px-4">{account.name}</td>
                          <td className="py-3 px-4">
                            {account.gstApplicable ? (
                              <Badge className="bg-green-100 text-green-800">Yes</Badge>
                            ) : (
                              <Badge className="bg-gray-100 text-gray-800">No</Badge>
                            )}
                          </td>
                          <td className="py-3 px-4 font-mono">
                            {account.gstApplicable ? `${account.gstRate}%` : 'N/A'}
                          </td>
                          <td className="py-3 px-4 font-mono">
                            {account.gstApplicable ? account.hsnCode : 'N/A'}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>

            {/* GST Summary */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <PieChart className="h-5 w-5 text-green-600" />
                  GST Summary
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">
                      {accountMapping.length}
                    </div>
                    <div className="text-sm text-gray-600">Total Accounts</div>
                  </div>
                  <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">
                      {accountMapping.filter(a => a.gstApplicable).length}
                    </div>
                    <div className="text-sm text-gray-600">GST Applicable</div>
                  </div>
                  <div className="text-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <div className="text-2xl font-bold text-gray-600">
                      {accountMapping.filter(a => !a.gstApplicable).length}
                    </div>
                    <div className="text-sm text-gray-600">Non-GST Accounts</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Add Rate Dialog */}
        <Dialog open={showAddRate} onOpenChange={setShowAddRate}>
          <DialogContent className="max-w-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Plus className="h-5 w-5 text-orange-600" />
                Add New GST Rate
              </DialogTitle>
              <DialogDescription>
                Add a new GST rate configuration
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="rate">GST Rate (%)</Label>
                  <Input
                    id="rate"
                    type="number"
                    value={newRate.rate}
                    onChange={(e) => setNewRate({...newRate, rate: parseFloat(e.target.value)})}
                  />
                </div>
                <div>
                  <Label htmlFor="description">Description</Label>
                  <Input
                    id="description"
                    value={newRate.description}
                    onChange={(e) => setNewRate({...newRate, description: e.target.value})}
                  />
                </div>
                <div>
                  <Label htmlFor="cgst">CGST (%)</Label>
                  <Input
                    id="cgst"
                    type="number"
                    value={newRate.cgst}
                    onChange={(e) => setNewRate({...newRate, cgst: parseFloat(e.target.value)})}
                  />
                </div>
                <div>
                  <Label htmlFor="sgst">SGST (%)</Label>
                  <Input
                    id="sgst"
                    type="number"
                    value={newRate.sgst}
                    onChange={(e) => setNewRate({...newRate, sgst: parseFloat(e.target.value)})}
                  />
                </div>
                <div>
                  <Label htmlFor="igst">IGST (%)</Label>
                  <Input
                    id="igst"
                    type="number"
                    value={newRate.igst}
                    onChange={(e) => setNewRate({...newRate, igst: parseFloat(e.target.value)})}
                  />
                </div>
                <div>
                  <Label htmlFor="utgst">UTGST (%)</Label>
                  <Input
                    id="utgst"
                    type="number"
                    value={newRate.utgst}
                    onChange={(e) => setNewRate({...newRate, utgst: parseFloat(e.target.value)})}
                  />
                </div>
              </div>
            </div>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowAddRate(false)}>
                Cancel
              </Button>
              <Button onClick={handleAddRate}>
                <Plus className="h-4 w-4 mr-2" />
                Add Rate
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Add HSN Dialog */}
        <Dialog open={showAddHSN} onOpenChange={setShowAddHSN}>
          <DialogContent className="max-w-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Plus className="h-5 w-5 text-blue-600" />
                Add New HSN Code
              </DialogTitle>
              <DialogDescription>
                Add a new HSN code for goods and services
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="hsnCode">HSN Code</Label>
                  <Input
                    id="hsnCode"
                    value={newHSN.code}
                    onChange={(e) => setNewHSN({...newHSN, code: e.target.value})}
                    placeholder="9987"
                  />
                </div>
                <div>
                  <Label htmlFor="hsnGstRate">GST Rate (%)</Label>
                  <Input
                    id="hsnGstRate"
                    type="number"
                    value={newHSN.gstRate}
                    onChange={(e) => setNewHSN({...newHSN, gstRate: parseFloat(e.target.value)})}
                  />
                </div>
                <div className="md:col-span-2">
                  <Label htmlFor="hsnDescription">Description</Label>
                  <Input
                    id="hsnDescription"
                    value={newHSN.description}
                    onChange={(e) => setNewHSN({...newHSN, description: e.target.value})}
                    placeholder="Business Support Services"
                  />
                </div>
              </div>
            </div>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowAddHSN(false)}>
                Cancel
              </Button>
              <Button onClick={handleAddHSN}>
                <Plus className="h-4 w-4 mr-2" />
                Add HSN Code
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Bulk Configuration Dialog */}
        <Dialog open={showBulkConfig} onOpenChange={setShowBulkConfig}>
          <DialogContent className="max-w-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5 text-purple-600" />
                Bulk GST Configuration
              </DialogTitle>
              <DialogDescription>
                Apply GST settings to multiple accounts at once
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div>
                <Label htmlFor="defaultGSTRate">Default GST Rate (%)</Label>
                <Select value={bulkConfig.defaultGSTRate.toString()} onValueChange={(value) => setBulkConfig({...bulkConfig, defaultGSTRate: parseFloat(value)})}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="0">0%</SelectItem>
                    <SelectItem value="5">5%</SelectItem>
                    <SelectItem value="12">12%</SelectItem>
                    <SelectItem value="18">18%</SelectItem>
                    <SelectItem value="28">28%</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <Label htmlFor="defaultHSNCode">Default HSN Code</Label>
                <Input
                  id="defaultHSNCode"
                  value={bulkConfig.defaultHSNCode}
                  onChange={(e) => setBulkConfig({...bulkConfig, defaultHSNCode: e.target.value})}
                  placeholder="9987"
                />
              </div>
              
              <div className="space-y-2">
                <Label>Apply to:</Label>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      id="applyToSales" 
                      checked={bulkConfig.applyToSales}
                      onCheckedChange={(checked) => setBulkConfig({...bulkConfig, applyToSales: checked as boolean})}
                    />
                    <Label htmlFor="applyToSales">Sales Accounts</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      id="applyToPurchase" 
                      checked={bulkConfig.applyToPurchase}
                      onCheckedChange={(checked) => setBulkConfig({...bulkConfig, applyToPurchase: checked as boolean})}
                    />
                    <Label htmlFor="applyToPurchase">Purchase Accounts</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      id="applyToExpenses" 
                      checked={bulkConfig.applyToExpenses}
                      onCheckedChange={(checked) => setBulkConfig({...bulkConfig, applyToExpenses: checked as boolean})}
                    />
                    <Label htmlFor="applyToExpenses">Expense Accounts</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      id="applyToAssets" 
                      checked={bulkConfig.applyToAssets}
                      onCheckedChange={(checked) => setBulkConfig({...bulkConfig, applyToAssets: checked as boolean})}
                    />
                    <Label htmlFor="applyToAssets">Asset Accounts</Label>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowBulkConfig(false)}>
                Cancel
              </Button>
              <Button onClick={handleBulkConfig}>
                <Settings className="h-4 w-4 mr-2" />
                Apply Changes
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Export Dialog */}
        <Dialog open={showExport} onOpenChange={setShowExport}>
          <DialogContent className="max-w-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Download className="h-5 w-5 text-orange-600" />
                Export GST Configuration
              </DialogTitle>
              <DialogDescription>
                Choose export format and options for your GST configuration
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
                    <Checkbox id="includeSettings" defaultChecked />
                    <Label htmlFor="includeSettings">Include GST Settings</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeRates" defaultChecked />
                    <Label htmlFor="includeRates">Include GST Rates</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeHSN" defaultChecked />
                    <Label htmlFor="includeHSN">Include HSN Codes</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeMapping" defaultChecked />
                    <Label htmlFor="includeMapping">Include Account Mapping</Label>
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
                Export Configuration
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

          {/* Account Mapping Tab */}
          <TabsContent value="mapping" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Database className="h-5 w-5 text-purple-600" />
                  Account-GST Mapping
                </CardTitle>
                <CardDescription>
                  Map accounts to GST rates and HSN codes
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between items-center mb-4">
                  <div className="flex gap-2 items-center">
              <Button onClick={() => setShowBulkConfig(true)}>
                      <Settings className="h-4 w-4 mr-2" />
                      Bulk Configuration
                    </Button>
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
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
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
  const [showAddHSN, setShowAddHSN] = useState(false)
  const [showBulkConfig, setShowBulkConfig] = useState(false)
  const [showExport, setShowExport] = useState(false)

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

  const handleAddRate = () => {
    setGSTRates([...gstRates, newRate])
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

  const handleAddHSN = () => {
    setHSNCodes([...hsnCodes, newHSN])
    setNewHSN({
      code: '',
      description: '',
      gstRate: 18,
      status: 'Active'
    })
    setShowAddHSN(false)
  }

  const handleBulkConfig = () => {
    // Apply bulk configuration logic here
    console.log('Applying bulk configuration:', bulkConfig)
    setShowBulkConfig(false)
  }

  
  const handleSearchclassNameh4w4mr2SearchAccounts = () => {
    console.log('<Search className="h-4 w-4 mr-2" />
                      Search Accounts clicked');
    // TODO: Implement <Search className="h-4 w-4 mr-2" />
                      Search Accounts functionality
  };
return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                <Percent className="h-8 w-8 text-orange-600" />
                GST Configuration
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                📊 Financial Management &gt; ⚙️ Settings &gt; 🧾 GST Configuration
              </p>
            </div>
            <div className="flex gap-2 items-center">
              <Button variant="outline" onClick={() => setShowExport(true)}>
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              <Button className="bg-orange-600 hover:bg-orange-700 text-white">
                <Save className="h-4 w-4 mr-2" />
                Save Settings
              </Button>
            </div>
          </div>
        </div>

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
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5 text-gray-500" />
                  GST Settings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="gstNumber">GST Registration Number</Label>
                    <Input
                      id="gstNumber"
                      value={gstSettings.gstNumber}
                      onChange={(e) => setGSTSettings({...gstSettings, gstNumber: e.target.value})}
                    />
                  </div>
                  <div>
                    <Label htmlFor="companyName">Company Name</Label>
                    <Input
                      id="companyName"
                      value={gstSettings.companyName}
                      onChange={(e) => setGSTSettings({...gstSettings, companyName: e.target.value})}
                    />
                  </div>
                  <div>
                    <Label htmlFor="gstRegistrationDate">GST Registration Date</Label>
                    <Input
                      id="gstRegistrationDate"
                      type="date"
                      value={gstSettings.gstRegistrationDate}
                      onChange={(e) => setGSTSettings({...gstSettings, gstRegistrationDate: e.target.value})}
                    />
                  </div>
                  <div>
                    <Label htmlFor="gstStatus">GST Status</Label>
                    <Select value={gstSettings.gstStatus} onValueChange={(value) => setGSTSettings({...gstSettings, gstStatus: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Active">Active</SelectItem>
                        <SelectItem value="Inactive">Inactive</SelectItem>
                        <SelectItem value="Suspended">Suspended</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="returnFilingFrequency">Return Filing Frequency</Label>
                    <Select value={gstSettings.returnFilingFrequency} onValueChange={(value) => setGSTSettings({...gstSettings, returnFilingFrequency: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Monthly">Monthly</SelectItem>
                        <SelectItem value="Quarterly">Quarterly</SelectItem>
                        <SelectItem value="Annually">Annually</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="returnFilingDueDate">Return Filing Due Date</Label>
                    <Input
                      id="returnFilingDueDate"
                      value={gstSettings.returnFilingDueDate}
                      onChange={(e) => setGSTSettings({...gstSettings, returnFilingDueDate: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold">Default GST Rates</h4>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div>
                      <Label htmlFor="defaultCGST">CGST (%)</Label>
                      <Input
                        id="defaultCGST"
                        type="number"
                        value={gstSettings.defaultCGST}
                        onChange={(e) => setGSTSettings({...gstSettings, defaultCGST: parseFloat(e.target.value)})}
                      />
                    </div>
                    <div>
                      <Label htmlFor="defaultSGST">SGST (%)</Label>
                      <Input
                        id="defaultSGST"
                        type="number"
                        value={gstSettings.defaultSGST}
                        onChange={(e) => setGSTSettings({...gstSettings, defaultSGST: parseFloat(e.target.value)})}
                      />
                    </div>
                    <div>
                      <Label htmlFor="defaultIGST">IGST (%)</Label>
                      <Input
                        id="defaultIGST"
                        type="number"
                        value={gstSettings.defaultIGST}
                        onChange={(e) => setGSTSettings({...gstSettings, defaultIGST: parseFloat(e.target.value)})}
                      />
                    </div>
                    <div>
                      <Label htmlFor="defaultUTGST">UTGST (%)</Label>
                      <Input
                        id="defaultUTGST"
                        type="number"
                        value={gstSettings.defaultUTGST}
                        onChange={(e) => setGSTSettings({...gstSettings, defaultUTGST: parseFloat(e.target.value)})}
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* GST Rates Tab */}
          <TabsContent value="rates" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Percent className="h-5 w-5 text-orange-600" />
                  GST Rate Configuration
                </CardTitle>
                <CardDescription>
                  Manage GST rates for different types of goods and services
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between items-center mb-4">
                  <div className="flex gap-2 items-center">
              <Button onClick={() => setShowAddRate(true)}>
                      <Plus className="h-4 w-4 mr-2" />
                      Add New Rate
                    </Button>
                    <Button variant="outline">
                      <Edit className="h-4 w-4 mr-2" />
                      Edit Rate
                    </Button>
                    <Button variant="outline" className="text-red-600">
                      <Trash2 className="h-4 w-4 mr-2" />
                      Delete Rate
                    </Button>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-semibold">GST Rate</th>
                        <th className="text-left py-3 px-4 font-semibold">CGST</th>
                        <th className="text-left py-3 px-4 font-semibold">SGST</th>
                        <th className="text-left py-3 px-4 font-semibold">IGST</th>
                        <th className="text-left py-3 px-4 font-semibold">UTGST</th>
                        <th className="text-left py-3 px-4 font-semibold">Description</th>
                        <th className="text-left py-3 px-4 font-semibold">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {gstRates.map((rate, index) => (
                        <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                          <td className="py-3 px-4 font-mono">{rate.rate}%</td>
                          <td className="py-3 px-4 font-mono">{rate.cgst}%</td>
                          <td className="py-3 px-4 font-mono">{rate.sgst}%</td>
                          <td className="py-3 px-4 font-mono">{rate.igst}%</td>
                          <td className="py-3 px-4 font-mono">{rate.utgst}%</td>
                          <td className="py-3 px-4">{rate.description}</td>
                          <td className="py-3 px-4">{getStatusBadge(rate.status)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* HSN Codes Tab */}
          <TabsContent value="hsn" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Hash className="h-5 w-5 text-blue-600" />
                  HSN Code Management
                </CardTitle>
                <CardDescription>
                  Manage HSN codes for different goods and services
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between items-center mb-4">
                  <div className="flex gap-2 items-center">
              <Button onClick={() => setShowAddHSN(true)}>
                      <Plus className="h-4 w-4 mr-2" />
                      Add HSN Code
                    </Button>
                    <Button variant="outline">
                      <Upload className="h-4 w-4 mr-2" />
                      Import HSN Codes
                    </Button>
                    <Button variant="outline">
                      <Search className="h-4 w-4 mr-2" />
                      Search HSN
                    </Button>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-semibold">HSN Code</th>
                        <th className="text-left py-3 px-4 font-semibold">Description</th>
                        <th className="text-left py-3 px-4 font-semibold">GST Rate</th>
                        <th className="text-left py-3 px-4 font-semibold">Status</th>
                        <th className="text-left py-3 px-4 font-semibold">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {hsnCodes.map((hsn, index) => (
                        <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                          <td className="py-3 px-4 font-mono">{hsn.code}</td>
                          <td className="py-3 px-4">{hsn.description}</td>
                          <td className="py-3 px-4 font-mono">{hsn.gstRate}%</td>
                          <td className="py-3 px-4">{getStatusBadge(hsn.status)}</td>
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
              </CardContent>
            </Card>
          </TabsContent>

          {/* Account Mapping Tab */}
          <TabsContent value="mapping" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Database className="h-5 w-5 text-purple-600" />
                  Account-GST Mapping
                </CardTitle>
                <CardDescription>
                  Map accounts to GST rates and HSN codes
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between items-center mb-4">
                  <div className="flex gap-2 items-center">
              <Button onClick={() => setShowBulkConfig(true)}>
                      <Settings className="h-4 w-4 mr-2" />
                      Bulk Configuration
                    </Button>
                    <Buttonvariant="outline" onClick={handleSearchclassNameh4w4mr2SearchAccounts}>
                      <Search className="h-4 w-4 mr-2" />
                      Search Accounts
                    </Button>
                    <Button variant="outline">
                      <Download className="h-4 w-4 mr-2" />
                      Export Mapping
                    </Button>
                    <Button variant="outline">
                      <RefreshCw className="h-4 w-4 mr-2" />
                      Refresh
                    </Button>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-semibold">Account Code</th>
                        <th className="text-left py-3 px-4 font-semibold">Account Name</th>
                        <th className="text-left py-3 px-4 font-semibold">GST Applicable</th>
                        <th className="text-left py-3 px-4 font-semibold">GST Rate</th>
                        <th className="text-left py-3 px-4 font-semibold">HSN Code</th>
                      </tr>
                    </thead>
                    <tbody>
                      {accountMapping.map((account, index) => (
                        <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                          <td className="py-3 px-4 font-mono">{account.code}</td>
                          <td className="py-3 px-4">{account.name}</td>
                          <td className="py-3 px-4">
                            {account.gstApplicable ? (
                              <Badge className="bg-green-100 text-green-800">Yes</Badge>
                            ) : (
                              <Badge className="bg-gray-100 text-gray-800">No</Badge>
                            )}
                          </td>
                          <td className="py-3 px-4 font-mono">
                            {account.gstApplicable ? `${account.gstRate}%` : 'N/A'}
                          </td>
                          <td className="py-3 px-4 font-mono">
                            {account.gstApplicable ? account.hsnCode : 'N/A'}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>

            {/* GST Summary */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <PieChart className="h-5 w-5 text-green-600" />
                  GST Summary
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">
                      {accountMapping.length}
                    </div>
                    <div className="text-sm text-gray-600">Total Accounts</div>
                  </div>
                  <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">
                      {accountMapping.filter(a => a.gstApplicable).length}
                    </div>
                    <div className="text-sm text-gray-600">GST Applicable</div>
                  </div>
                  <div className="text-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <div className="text-2xl font-bold text-gray-600">
                      {accountMapping.filter(a => !a.gstApplicable).length}
                    </div>
                    <div className="text-sm text-gray-600">Non-GST Accounts</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Add Rate Dialog */}
        <Dialog open={showAddRate} onOpenChange={setShowAddRate}>
          <DialogContent className="max-w-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Plus className="h-5 w-5 text-orange-600" />
                Add New GST Rate
              </DialogTitle>
              <DialogDescription>
                Add a new GST rate configuration
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="rate">GST Rate (%)</Label>
                  <Input
                    id="rate"
                    type="number"
                    value={newRate.rate}
                    onChange={(e) => setNewRate({...newRate, rate: parseFloat(e.target.value)})}
                  />
                </div>
                <div>
                  <Label htmlFor="description">Description</Label>
                  <Input
                    id="description"
                    value={newRate.description}
                    onChange={(e) => setNewRate({...newRate, description: e.target.value})}
                  />
                </div>
                <div>
                  <Label htmlFor="cgst">CGST (%)</Label>
                  <Input
                    id="cgst"
                    type="number"
                    value={newRate.cgst}
                    onChange={(e) => setNewRate({...newRate, cgst: parseFloat(e.target.value)})}
                  />
                </div>
                <div>
                  <Label htmlFor="sgst">SGST (%)</Label>
                  <Input
                    id="sgst"
                    type="number"
                    value={newRate.sgst}
                    onChange={(e) => setNewRate({...newRate, sgst: parseFloat(e.target.value)})}
                  />
                </div>
                <div>
                  <Label htmlFor="igst">IGST (%)</Label>
                  <Input
                    id="igst"
                    type="number"
                    value={newRate.igst}
                    onChange={(e) => setNewRate({...newRate, igst: parseFloat(e.target.value)})}
                  />
                </div>
                <div>
                  <Label htmlFor="utgst">UTGST (%)</Label>
                  <Input
                    id="utgst"
                    type="number"
                    value={newRate.utgst}
                    onChange={(e) => setNewRate({...newRate, utgst: parseFloat(e.target.value)})}
                  />
                </div>
              </div>
            </div>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowAddRate(false)}>
                Cancel
              </Button>
              <Button onClick={handleAddRate}>
                <Plus className="h-4 w-4 mr-2" />
                Add Rate
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Add HSN Dialog */}
        <Dialog open={showAddHSN} onOpenChange={setShowAddHSN}>
          <DialogContent className="max-w-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Plus className="h-5 w-5 text-blue-600" />
                Add New HSN Code
              </DialogTitle>
              <DialogDescription>
                Add a new HSN code for goods and services
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="hsnCode">HSN Code</Label>
                  <Input
                    id="hsnCode"
                    value={newHSN.code}
                    onChange={(e) => setNewHSN({...newHSN, code: e.target.value})}
                    placeholder="9987"
                  />
                </div>
                <div>
                  <Label htmlFor="hsnGstRate">GST Rate (%)</Label>
                  <Input
                    id="hsnGstRate"
                    type="number"
                    value={newHSN.gstRate}
                    onChange={(e) => setNewHSN({...newHSN, gstRate: parseFloat(e.target.value)})}
                  />
                </div>
                <div className="md:col-span-2">
                  <Label htmlFor="hsnDescription">Description</Label>
                  <Input
                    id="hsnDescription"
                    value={newHSN.description}
                    onChange={(e) => setNewHSN({...newHSN, description: e.target.value})}
                    placeholder="Business Support Services"
                  />
                </div>
              </div>
            </div>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowAddHSN(false)}>
                Cancel
              </Button>
              <Button onClick={handleAddHSN}>
                <Plus className="h-4 w-4 mr-2" />
                Add HSN Code
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Bulk Configuration Dialog */}
        <Dialog open={showBulkConfig} onOpenChange={setShowBulkConfig}>
          <DialogContent className="max-w-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5 text-purple-600" />
                Bulk GST Configuration
              </DialogTitle>
              <DialogDescription>
                Apply GST settings to multiple accounts at once
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div>
                <Label htmlFor="defaultGSTRate">Default GST Rate (%)</Label>
                <Select value={bulkConfig.defaultGSTRate.toString()} onValueChange={(value) => setBulkConfig({...bulkConfig, defaultGSTRate: parseFloat(value)})}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="0">0%</SelectItem>
                    <SelectItem value="5">5%</SelectItem>
                    <SelectItem value="12">12%</SelectItem>
                    <SelectItem value="18">18%</SelectItem>
                    <SelectItem value="28">28%</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <Label htmlFor="defaultHSNCode">Default HSN Code</Label>
                <Input
                  id="defaultHSNCode"
                  value={bulkConfig.defaultHSNCode}
                  onChange={(e) => setBulkConfig({...bulkConfig, defaultHSNCode: e.target.value})}
                  placeholder="9987"
                />
              </div>
              
              <div className="space-y-2">
                <Label>Apply to:</Label>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      id="applyToSales" 
                      checked={bulkConfig.applyToSales}
                      onCheckedChange={(checked) => setBulkConfig({...bulkConfig, applyToSales: checked as boolean})}
                    />
                    <Label htmlFor="applyToSales">Sales Accounts</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      id="applyToPurchase" 
                      checked={bulkConfig.applyToPurchase}
                      onCheckedChange={(checked) => setBulkConfig({...bulkConfig, applyToPurchase: checked as boolean})}
                    />
                    <Label htmlFor="applyToPurchase">Purchase Accounts</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      id="applyToExpenses" 
                      checked={bulkConfig.applyToExpenses}
                      onCheckedChange={(checked) => setBulkConfig({...bulkConfig, applyToExpenses: checked as boolean})}
                    />
                    <Label htmlFor="applyToExpenses">Expense Accounts</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      id="applyToAssets" 
                      checked={bulkConfig.applyToAssets}
                      onCheckedChange={(checked) => setBulkConfig({...bulkConfig, applyToAssets: checked as boolean})}
                    />
                    <Label htmlFor="applyToAssets">Asset Accounts</Label>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowBulkConfig(false)}>
                Cancel
              </Button>
              <Button onClick={handleBulkConfig}>
                <Settings className="h-4 w-4 mr-2" />
                Apply Changes
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Export Dialog */}
        <Dialog open={showExport} onOpenChange={setShowExport}>
          <DialogContent className="max-w-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Download className="h-5 w-5 text-orange-600" />
                Export GST Configuration
              </DialogTitle>
              <DialogDescription>
                Choose export format and options for your GST configuration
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
                    <Checkbox id="includeSettings" defaultChecked />
                    <Label htmlFor="includeSettings">Include GST Settings</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeRates" defaultChecked />
                    <Label htmlFor="includeRates">Include GST Rates</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeHSN" defaultChecked />
                    <Label htmlFor="includeHSN">Include HSN Codes</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeMapping" defaultChecked />
                    <Label htmlFor="includeMapping">Include Account Mapping</Label>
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
                Export Configuration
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
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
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
  const [showAddHSN, setShowAddHSN] = useState(false)
  const [showBulkConfig, setShowBulkConfig] = useState(false)
  const [showExport, setShowExport] = useState(false)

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

  const handleAddRate = () => {
    setGSTRates([...gstRates, newRate])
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

  const handleAddHSN = () => {
    setHSNCodes([...hsnCodes, newHSN])
    setNewHSN({
      code: '',
      description: '',
      gstRate: 18,
      status: 'Active'
    })
    setShowAddHSN(false)
  }

  const handleBulkConfig = () => {
    // Apply bulk configuration logic here
    console.log('Applying bulk configuration:', bulkConfig)
    setShowBulkConfig(false)
  }

  
  const handleDownloadclassNameh4w4mr2ExportMapping = () => {
    console.log('<Download className="h-4 w-4 mr-2" />
                      Export Mapping clicked');
    // TODO: Implement <Download className="h-4 w-4 mr-2" />
                      Export Mapping functionality
  };
return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                <Percent className="h-8 w-8 text-orange-600" />
                GST Configuration
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                📊 Financial Management &gt; ⚙️ Settings &gt; 🧾 GST Configuration
              </p>
            </div>
            <div className="flex gap-2 items-center">
              <Button variant="outline" onClick={() => setShowExport(true)}>
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              <Button className="bg-orange-600 hover:bg-orange-700 text-white">
                <Save className="h-4 w-4 mr-2" />
                Save Settings
              </Button>
            </div>
          </div>
        </div>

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
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5 text-gray-500" />
                  GST Settings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="gstNumber">GST Registration Number</Label>
                    <Input
                      id="gstNumber"
                      value={gstSettings.gstNumber}
                      onChange={(e) => setGSTSettings({...gstSettings, gstNumber: e.target.value})}
                    />
                  </div>
                  <div>
                    <Label htmlFor="companyName">Company Name</Label>
                    <Input
                      id="companyName"
                      value={gstSettings.companyName}
                      onChange={(e) => setGSTSettings({...gstSettings, companyName: e.target.value})}
                    />
                  </div>
                  <div>
                    <Label htmlFor="gstRegistrationDate">GST Registration Date</Label>
                    <Input
                      id="gstRegistrationDate"
                      type="date"
                      value={gstSettings.gstRegistrationDate}
                      onChange={(e) => setGSTSettings({...gstSettings, gstRegistrationDate: e.target.value})}
                    />
                  </div>
                  <div>
                    <Label htmlFor="gstStatus">GST Status</Label>
                    <Select value={gstSettings.gstStatus} onValueChange={(value) => setGSTSettings({...gstSettings, gstStatus: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Active">Active</SelectItem>
                        <SelectItem value="Inactive">Inactive</SelectItem>
                        <SelectItem value="Suspended">Suspended</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="returnFilingFrequency">Return Filing Frequency</Label>
                    <Select value={gstSettings.returnFilingFrequency} onValueChange={(value) => setGSTSettings({...gstSettings, returnFilingFrequency: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Monthly">Monthly</SelectItem>
                        <SelectItem value="Quarterly">Quarterly</SelectItem>
                        <SelectItem value="Annually">Annually</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="returnFilingDueDate">Return Filing Due Date</Label>
                    <Input
                      id="returnFilingDueDate"
                      value={gstSettings.returnFilingDueDate}
                      onChange={(e) => setGSTSettings({...gstSettings, returnFilingDueDate: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold">Default GST Rates</h4>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div>
                      <Label htmlFor="defaultCGST">CGST (%)</Label>
                      <Input
                        id="defaultCGST"
                        type="number"
                        value={gstSettings.defaultCGST}
                        onChange={(e) => setGSTSettings({...gstSettings, defaultCGST: parseFloat(e.target.value)})}
                      />
                    </div>
                    <div>
                      <Label htmlFor="defaultSGST">SGST (%)</Label>
                      <Input
                        id="defaultSGST"
                        type="number"
                        value={gstSettings.defaultSGST}
                        onChange={(e) => setGSTSettings({...gstSettings, defaultSGST: parseFloat(e.target.value)})}
                      />
                    </div>
                    <div>
                      <Label htmlFor="defaultIGST">IGST (%)</Label>
                      <Input
                        id="defaultIGST"
                        type="number"
                        value={gstSettings.defaultIGST}
                        onChange={(e) => setGSTSettings({...gstSettings, defaultIGST: parseFloat(e.target.value)})}
                      />
                    </div>
                    <div>
                      <Label htmlFor="defaultUTGST">UTGST (%)</Label>
                      <Input
                        id="defaultUTGST"
                        type="number"
                        value={gstSettings.defaultUTGST}
                        onChange={(e) => setGSTSettings({...gstSettings, defaultUTGST: parseFloat(e.target.value)})}
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* GST Rates Tab */}
          <TabsContent value="rates" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Percent className="h-5 w-5 text-orange-600" />
                  GST Rate Configuration
                </CardTitle>
                <CardDescription>
                  Manage GST rates for different types of goods and services
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between items-center mb-4">
                  <div className="flex gap-2 items-center">
              <Button onClick={() => setShowAddRate(true)}>
                      <Plus className="h-4 w-4 mr-2" />
                      Add New Rate
                    </Button>
                    <Button variant="outline">
                      <Edit className="h-4 w-4 mr-2" />
                      Edit Rate
                    </Button>
                    <Button variant="outline" className="text-red-600">
                      <Trash2 className="h-4 w-4 mr-2" />
                      Delete Rate
                    </Button>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-semibold">GST Rate</th>
                        <th className="text-left py-3 px-4 font-semibold">CGST</th>
                        <th className="text-left py-3 px-4 font-semibold">SGST</th>
                        <th className="text-left py-3 px-4 font-semibold">IGST</th>
                        <th className="text-left py-3 px-4 font-semibold">UTGST</th>
                        <th className="text-left py-3 px-4 font-semibold">Description</th>
                        <th className="text-left py-3 px-4 font-semibold">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {gstRates.map((rate, index) => (
                        <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                          <td className="py-3 px-4 font-mono">{rate.rate}%</td>
                          <td className="py-3 px-4 font-mono">{rate.cgst}%</td>
                          <td className="py-3 px-4 font-mono">{rate.sgst}%</td>
                          <td className="py-3 px-4 font-mono">{rate.igst}%</td>
                          <td className="py-3 px-4 font-mono">{rate.utgst}%</td>
                          <td className="py-3 px-4">{rate.description}</td>
                          <td className="py-3 px-4">{getStatusBadge(rate.status)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* HSN Codes Tab */}
          <TabsContent value="hsn" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Hash className="h-5 w-5 text-blue-600" />
                  HSN Code Management
                </CardTitle>
                <CardDescription>
                  Manage HSN codes for different goods and services
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between items-center mb-4">
                  <div className="flex gap-2 items-center">
              <Button onClick={() => setShowAddHSN(true)}>
                      <Plus className="h-4 w-4 mr-2" />
                      Add HSN Code
                    </Button>
                    <Button variant="outline">
                      <Upload className="h-4 w-4 mr-2" />
                      Import HSN Codes
                    </Button>
                    <Button variant="outline">
                      <Search className="h-4 w-4 mr-2" />
                      Search HSN
                    </Button>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-semibold">HSN Code</th>
                        <th className="text-left py-3 px-4 font-semibold">Description</th>
                        <th className="text-left py-3 px-4 font-semibold">GST Rate</th>
                        <th className="text-left py-3 px-4 font-semibold">Status</th>
                        <th className="text-left py-3 px-4 font-semibold">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {hsnCodes.map((hsn, index) => (
                        <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                          <td className="py-3 px-4 font-mono">{hsn.code}</td>
                          <td className="py-3 px-4">{hsn.description}</td>
                          <td className="py-3 px-4 font-mono">{hsn.gstRate}%</td>
                          <td className="py-3 px-4">{getStatusBadge(hsn.status)}</td>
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
              </CardContent>
            </Card>
          </TabsContent>

          {/* Account Mapping Tab */}
          <TabsContent value="mapping" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Database className="h-5 w-5 text-purple-600" />
                  Account-GST Mapping
                </CardTitle>
                <CardDescription>
                  Map accounts to GST rates and HSN codes
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between items-center mb-4">
                  <div className="flex gap-2 items-center">
              <Button onClick={() => setShowBulkConfig(true)}>
                      <Settings className="h-4 w-4 mr-2" />
                      Bulk Configuration
                    </Button>
                    <Button variant="outline">
                      <Search className="h-4 w-4 mr-2" />
                      Search Accounts
                    </Button>
                    <Buttonvariant="outline" onClick={handleDownloadclassNameh4w4mr2ExportMapping}>
                      <Download className="h-4 w-4 mr-2" />
                      Export Mapping
                    </Button>
                    <Button variant="outline">
                      <RefreshCw className="h-4 w-4 mr-2" />
                      Refresh
                    </Button>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-semibold">Account Code</th>
                        <th className="text-left py-3 px-4 font-semibold">Account Name</th>
                        <th className="text-left py-3 px-4 font-semibold">GST Applicable</th>
                        <th className="text-left py-3 px-4 font-semibold">GST Rate</th>
                        <th className="text-left py-3 px-4 font-semibold">HSN Code</th>
                      </tr>
                    </thead>
                    <tbody>
                      {accountMapping.map((account, index) => (
                        <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                          <td className="py-3 px-4 font-mono">{account.code}</td>
                          <td className="py-3 px-4">{account.name}</td>
                          <td className="py-3 px-4">
                            {account.gstApplicable ? (
                              <Badge className="bg-green-100 text-green-800">Yes</Badge>
                            ) : (
                              <Badge className="bg-gray-100 text-gray-800">No</Badge>
                            )}
                          </td>
                          <td className="py-3 px-4 font-mono">
                            {account.gstApplicable ? `${account.gstRate}%` : 'N/A'}
                          </td>
                          <td className="py-3 px-4 font-mono">
                            {account.gstApplicable ? account.hsnCode : 'N/A'}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>

            {/* GST Summary */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <PieChart className="h-5 w-5 text-green-600" />
                  GST Summary
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">
                      {accountMapping.length}
                    </div>
                    <div className="text-sm text-gray-600">Total Accounts</div>
                  </div>
                  <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">
                      {accountMapping.filter(a => a.gstApplicable).length}
                    </div>
                    <div className="text-sm text-gray-600">GST Applicable</div>
                  </div>
                  <div className="text-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <div className="text-2xl font-bold text-gray-600">
                      {accountMapping.filter(a => !a.gstApplicable).length}
                    </div>
                    <div className="text-sm text-gray-600">Non-GST Accounts</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Add Rate Dialog */}
        <Dialog open={showAddRate} onOpenChange={setShowAddRate}>
          <DialogContent className="max-w-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Plus className="h-5 w-5 text-orange-600" />
                Add New GST Rate
              </DialogTitle>
              <DialogDescription>
                Add a new GST rate configuration
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="rate">GST Rate (%)</Label>
                  <Input
                    id="rate"
                    type="number"
                    value={newRate.rate}
                    onChange={(e) => setNewRate({...newRate, rate: parseFloat(e.target.value)})}
                  />
                </div>
                <div>
                  <Label htmlFor="description">Description</Label>
                  <Input
                    id="description"
                    value={newRate.description}
                    onChange={(e) => setNewRate({...newRate, description: e.target.value})}
                  />
                </div>
                <div>
                  <Label htmlFor="cgst">CGST (%)</Label>
                  <Input
                    id="cgst"
                    type="number"
                    value={newRate.cgst}
                    onChange={(e) => setNewRate({...newRate, cgst: parseFloat(e.target.value)})}
                  />
                </div>
                <div>
                  <Label htmlFor="sgst">SGST (%)</Label>
                  <Input
                    id="sgst"
                    type="number"
                    value={newRate.sgst}
                    onChange={(e) => setNewRate({...newRate, sgst: parseFloat(e.target.value)})}
                  />
                </div>
                <div>
                  <Label htmlFor="igst">IGST (%)</Label>
                  <Input
                    id="igst"
                    type="number"
                    value={newRate.igst}
                    onChange={(e) => setNewRate({...newRate, igst: parseFloat(e.target.value)})}
                  />
                </div>
                <div>
                  <Label htmlFor="utgst">UTGST (%)</Label>
                  <Input
                    id="utgst"
                    type="number"
                    value={newRate.utgst}
                    onChange={(e) => setNewRate({...newRate, utgst: parseFloat(e.target.value)})}
                  />
                </div>
              </div>
            </div>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowAddRate(false)}>
                Cancel
              </Button>
              <Button onClick={handleAddRate}>
                <Plus className="h-4 w-4 mr-2" />
                Add Rate
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Add HSN Dialog */}
        <Dialog open={showAddHSN} onOpenChange={setShowAddHSN}>
          <DialogContent className="max-w-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Plus className="h-5 w-5 text-blue-600" />
                Add New HSN Code
              </DialogTitle>
              <DialogDescription>
                Add a new HSN code for goods and services
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="hsnCode">HSN Code</Label>
                  <Input
                    id="hsnCode"
                    value={newHSN.code}
                    onChange={(e) => setNewHSN({...newHSN, code: e.target.value})}
                    placeholder="9987"
                  />
                </div>
                <div>
                  <Label htmlFor="hsnGstRate">GST Rate (%)</Label>
                  <Input
                    id="hsnGstRate"
                    type="number"
                    value={newHSN.gstRate}
                    onChange={(e) => setNewHSN({...newHSN, gstRate: parseFloat(e.target.value)})}
                  />
                </div>
                <div className="md:col-span-2">
                  <Label htmlFor="hsnDescription">Description</Label>
                  <Input
                    id="hsnDescription"
                    value={newHSN.description}
                    onChange={(e) => setNewHSN({...newHSN, description: e.target.value})}
                    placeholder="Business Support Services"
                  />
                </div>
              </div>
            </div>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowAddHSN(false)}>
                Cancel
              </Button>
              <Button onClick={handleAddHSN}>
                <Plus className="h-4 w-4 mr-2" />
                Add HSN Code
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Bulk Configuration Dialog */}
        <Dialog open={showBulkConfig} onOpenChange={setShowBulkConfig}>
          <DialogContent className="max-w-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5 text-purple-600" />
                Bulk GST Configuration
              </DialogTitle>
              <DialogDescription>
                Apply GST settings to multiple accounts at once
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div>
                <Label htmlFor="defaultGSTRate">Default GST Rate (%)</Label>
                <Select value={bulkConfig.defaultGSTRate.toString()} onValueChange={(value) => setBulkConfig({...bulkConfig, defaultGSTRate: parseFloat(value)})}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="0">0%</SelectItem>
                    <SelectItem value="5">5%</SelectItem>
                    <SelectItem value="12">12%</SelectItem>
                    <SelectItem value="18">18%</SelectItem>
                    <SelectItem value="28">28%</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <Label htmlFor="defaultHSNCode">Default HSN Code</Label>
                <Input
                  id="defaultHSNCode"
                  value={bulkConfig.defaultHSNCode}
                  onChange={(e) => setBulkConfig({...bulkConfig, defaultHSNCode: e.target.value})}
                  placeholder="9987"
                />
              </div>
              
              <div className="space-y-2">
                <Label>Apply to:</Label>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      id="applyToSales" 
                      checked={bulkConfig.applyToSales}
                      onCheckedChange={(checked) => setBulkConfig({...bulkConfig, applyToSales: checked as boolean})}
                    />
                    <Label htmlFor="applyToSales">Sales Accounts</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      id="applyToPurchase" 
                      checked={bulkConfig.applyToPurchase}
                      onCheckedChange={(checked) => setBulkConfig({...bulkConfig, applyToPurchase: checked as boolean})}
                    />
                    <Label htmlFor="applyToPurchase">Purchase Accounts</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      id="applyToExpenses" 
                      checked={bulkConfig.applyToExpenses}
                      onCheckedChange={(checked) => setBulkConfig({...bulkConfig, applyToExpenses: checked as boolean})}
                    />
                    <Label htmlFor="applyToExpenses">Expense Accounts</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      id="applyToAssets" 
                      checked={bulkConfig.applyToAssets}
                      onCheckedChange={(checked) => setBulkConfig({...bulkConfig, applyToAssets: checked as boolean})}
                    />
                    <Label htmlFor="applyToAssets">Asset Accounts</Label>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowBulkConfig(false)}>
                Cancel
              </Button>
              <Button onClick={handleBulkConfig}>
                <Settings className="h-4 w-4 mr-2" />
                Apply Changes
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Export Dialog */}
        <Dialog open={showExport} onOpenChange={setShowExport}>
          <DialogContent className="max-w-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Download className="h-5 w-5 text-orange-600" />
                Export GST Configuration
              </DialogTitle>
              <DialogDescription>
                Choose export format and options for your GST configuration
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
                    <Checkbox id="includeSettings" defaultChecked />
                    <Label htmlFor="includeSettings">Include GST Settings</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeRates" defaultChecked />
                    <Label htmlFor="includeRates">Include GST Rates</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeHSN" defaultChecked />
                    <Label htmlFor="includeHSN">Include HSN Codes</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeMapping" defaultChecked />
                    <Label htmlFor="includeMapping">Include Account Mapping</Label>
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
                Export Configuration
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
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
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
  const [showAddHSN, setShowAddHSN] = useState(false)
  const [showBulkConfig, setShowBulkConfig] = useState(false)
  const [showExport, setShowExport] = useState(false)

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

  const handleAddRate = () => {
    setGSTRates([...gstRates, newRate])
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

  const handleAddHSN = () => {
    setHSNCodes([...hsnCodes, newHSN])
    setNewHSN({
      code: '',
      description: '',
      gstRate: 18,
      status: 'Active'
    })
    setShowAddHSN(false)
  }

  const handleBulkConfig = () => {
    // Apply bulk configuration logic here
    console.log('Applying bulk configuration:', bulkConfig)
    setShowBulkConfig(false)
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
                <Percent className="h-8 w-8 text-orange-600" />
                GST Configuration
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                📊 Financial Management &gt; ⚙️ Settings &gt; 🧾 GST Configuration
              </p>
            </div>
            <div className="flex gap-2 items-center">
              <Button variant="outline" onClick={() => setShowExport(true)}>
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              <Button className="bg-orange-600 hover:bg-orange-700 text-white">
                <Save className="h-4 w-4 mr-2" />
                Save Settings
              </Button>
            </div>
          </div>
        </div>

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
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5 text-gray-500" />
                  GST Settings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="gstNumber">GST Registration Number</Label>
                    <Input
                      id="gstNumber"
                      value={gstSettings.gstNumber}
                      onChange={(e) => setGSTSettings({...gstSettings, gstNumber: e.target.value})}
                    />
                  </div>
                  <div>
                    <Label htmlFor="companyName">Company Name</Label>
                    <Input
                      id="companyName"
                      value={gstSettings.companyName}
                      onChange={(e) => setGSTSettings({...gstSettings, companyName: e.target.value})}
                    />
                  </div>
                  <div>
                    <Label htmlFor="gstRegistrationDate">GST Registration Date</Label>
                    <Input
                      id="gstRegistrationDate"
                      type="date"
                      value={gstSettings.gstRegistrationDate}
                      onChange={(e) => setGSTSettings({...gstSettings, gstRegistrationDate: e.target.value})}
                    />
                  </div>
                  <div>
                    <Label htmlFor="gstStatus">GST Status</Label>
                    <Select value={gstSettings.gstStatus} onValueChange={(value) => setGSTSettings({...gstSettings, gstStatus: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Active">Active</SelectItem>
                        <SelectItem value="Inactive">Inactive</SelectItem>
                        <SelectItem value="Suspended">Suspended</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="returnFilingFrequency">Return Filing Frequency</Label>
                    <Select value={gstSettings.returnFilingFrequency} onValueChange={(value) => setGSTSettings({...gstSettings, returnFilingFrequency: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Monthly">Monthly</SelectItem>
                        <SelectItem value="Quarterly">Quarterly</SelectItem>
                        <SelectItem value="Annually">Annually</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="returnFilingDueDate">Return Filing Due Date</Label>
                    <Input
                      id="returnFilingDueDate"
                      value={gstSettings.returnFilingDueDate}
                      onChange={(e) => setGSTSettings({...gstSettings, returnFilingDueDate: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold">Default GST Rates</h4>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div>
                      <Label htmlFor="defaultCGST">CGST (%)</Label>
                      <Input
                        id="defaultCGST"
                        type="number"
                        value={gstSettings.defaultCGST}
                        onChange={(e) => setGSTSettings({...gstSettings, defaultCGST: parseFloat(e.target.value)})}
                      />
                    </div>
                    <div>
                      <Label htmlFor="defaultSGST">SGST (%)</Label>
                      <Input
                        id="defaultSGST"
                        type="number"
                        value={gstSettings.defaultSGST}
                        onChange={(e) => setGSTSettings({...gstSettings, defaultSGST: parseFloat(e.target.value)})}
                      />
                    </div>
                    <div>
                      <Label htmlFor="defaultIGST">IGST (%)</Label>
                      <Input
                        id="defaultIGST"
                        type="number"
                        value={gstSettings.defaultIGST}
                        onChange={(e) => setGSTSettings({...gstSettings, defaultIGST: parseFloat(e.target.value)})}
                      />
                    </div>
                    <div>
                      <Label htmlFor="defaultUTGST">UTGST (%)</Label>
                      <Input
                        id="defaultUTGST"
                        type="number"
                        value={gstSettings.defaultUTGST}
                        onChange={(e) => setGSTSettings({...gstSettings, defaultUTGST: parseFloat(e.target.value)})}
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* GST Rates Tab */}
          <TabsContent value="rates" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Percent className="h-5 w-5 text-orange-600" />
                  GST Rate Configuration
                </CardTitle>
                <CardDescription>
                  Manage GST rates for different types of goods and services
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between items-center mb-4">
                  <div className="flex gap-2 items-center">
              <Button onClick={() => setShowAddRate(true)}>
                      <Plus className="h-4 w-4 mr-2" />
                      Add New Rate
                    </Button>
                    <Button variant="outline">
                      <Edit className="h-4 w-4 mr-2" />
                      Edit Rate
                    </Button>
                    <Button variant="outline" className="text-red-600">
                      <Trash2 className="h-4 w-4 mr-2" />
                      Delete Rate
                    </Button>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-semibold">GST Rate</th>
                        <th className="text-left py-3 px-4 font-semibold">CGST</th>
                        <th className="text-left py-3 px-4 font-semibold">SGST</th>
                        <th className="text-left py-3 px-4 font-semibold">IGST</th>
                        <th className="text-left py-3 px-4 font-semibold">UTGST</th>
                        <th className="text-left py-3 px-4 font-semibold">Description</th>
                        <th className="text-left py-3 px-4 font-semibold">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {gstRates.map((rate, index) => (
                        <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                          <td className="py-3 px-4 font-mono">{rate.rate}%</td>
                          <td className="py-3 px-4 font-mono">{rate.cgst}%</td>
                          <td className="py-3 px-4 font-mono">{rate.sgst}%</td>
                          <td className="py-3 px-4 font-mono">{rate.igst}%</td>
                          <td className="py-3 px-4 font-mono">{rate.utgst}%</td>
                          <td className="py-3 px-4">{rate.description}</td>
                          <td className="py-3 px-4">{getStatusBadge(rate.status)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* HSN Codes Tab */}
          <TabsContent value="hsn" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Hash className="h-5 w-5 text-blue-600" />
                  HSN Code Management
                </CardTitle>
                <CardDescription>
                  Manage HSN codes for different goods and services
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between items-center mb-4">
                  <div className="flex gap-2 items-center">
              <Button onClick={() => setShowAddHSN(true)}>
                      <Plus className="h-4 w-4 mr-2" />
                      Add HSN Code
                    </Button>
                    <Button variant="outline">
                      <Upload className="h-4 w-4 mr-2" />
                      Import HSN Codes
                    </Button>
                    <Button variant="outline">
                      <Search className="h-4 w-4 mr-2" />
                      Search HSN
                    </Button>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-semibold">HSN Code</th>
                        <th className="text-left py-3 px-4 font-semibold">Description</th>
                        <th className="text-left py-3 px-4 font-semibold">GST Rate</th>
                        <th className="text-left py-3 px-4 font-semibold">Status</th>
                        <th className="text-left py-3 px-4 font-semibold">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {hsnCodes.map((hsn, index) => (
                        <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                          <td className="py-3 px-4 font-mono">{hsn.code}</td>
                          <td className="py-3 px-4">{hsn.description}</td>
                          <td className="py-3 px-4 font-mono">{hsn.gstRate}%</td>
                          <td className="py-3 px-4">{getStatusBadge(hsn.status)}</td>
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
              </CardContent>
            </Card>
          </TabsContent>

          {/* Account Mapping Tab */}
          <TabsContent value="mapping" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Database className="h-5 w-5 text-purple-600" />
                  Account-GST Mapping
                </CardTitle>
                <CardDescription>
                  Map accounts to GST rates and HSN codes
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between items-center mb-4">
                  <div className="flex gap-2 items-center">
              <Button onClick={() => setShowBulkConfig(true)}>
                      <Settings className="h-4 w-4 mr-2" />
                      Bulk Configuration
                    </Button>
                    <Button variant="outline">
                      <Search className="h-4 w-4 mr-2" />
                      Search Accounts
                    </Button>
                    <Button variant="outline">
                      <Download className="h-4 w-4 mr-2" />
                      Export Mapping
                    </Button>
                    <Buttonvariant="outline" onClick={handleRefreshCwclassNameh4w4mr2Refresh}>
                      <RefreshCw className="h-4 w-4 mr-2" />
                      Refresh
                    </Button>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-semibold">Account Code</th>
                        <th className="text-left py-3 px-4 font-semibold">Account Name</th>
                        <th className="text-left py-3 px-4 font-semibold">GST Applicable</th>
                        <th className="text-left py-3 px-4 font-semibold">GST Rate</th>
                        <th className="text-left py-3 px-4 font-semibold">HSN Code</th>
                      </tr>
                    </thead>
                    <tbody>
                      {accountMapping.map((account, index) => (
                        <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                          <td className="py-3 px-4 font-mono">{account.code}</td>
                          <td className="py-3 px-4">{account.name}</td>
                          <td className="py-3 px-4">
                            {account.gstApplicable ? (
                              <Badge className="bg-green-100 text-green-800">Yes</Badge>
                            ) : (
                              <Badge className="bg-gray-100 text-gray-800">No</Badge>
                            )}
                          </td>
                          <td className="py-3 px-4 font-mono">
                            {account.gstApplicable ? `${account.gstRate}%` : 'N/A'}
                          </td>
                          <td className="py-3 px-4 font-mono">
                            {account.gstApplicable ? account.hsnCode : 'N/A'}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>

            {/* GST Summary */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <PieChart className="h-5 w-5 text-green-600" />
                  GST Summary
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">
                      {accountMapping.length}
                    </div>
                    <div className="text-sm text-gray-600">Total Accounts</div>
                  </div>
                  <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">
                      {accountMapping.filter(a => a.gstApplicable).length}
                    </div>
                    <div className="text-sm text-gray-600">GST Applicable</div>
                  </div>
                  <div className="text-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <div className="text-2xl font-bold text-gray-600">
                      {accountMapping.filter(a => !a.gstApplicable).length}
                    </div>
                    <div className="text-sm text-gray-600">Non-GST Accounts</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Add Rate Dialog */}
        <Dialog open={showAddRate} onOpenChange={setShowAddRate}>
          <DialogContent className="max-w-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Plus className="h-5 w-5 text-orange-600" />
                Add New GST Rate
              </DialogTitle>
              <DialogDescription>
                Add a new GST rate configuration
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="rate">GST Rate (%)</Label>
                  <Input
                    id="rate"
                    type="number"
                    value={newRate.rate}
                    onChange={(e) => setNewRate({...newRate, rate: parseFloat(e.target.value)})}
                  />
                </div>
                <div>
                  <Label htmlFor="description">Description</Label>
                  <Input
                    id="description"
                    value={newRate.description}
                    onChange={(e) => setNewRate({...newRate, description: e.target.value})}
                  />
                </div>
                <div>
                  <Label htmlFor="cgst">CGST (%)</Label>
                  <Input
                    id="cgst"
                    type="number"
                    value={newRate.cgst}
                    onChange={(e) => setNewRate({...newRate, cgst: parseFloat(e.target.value)})}
                  />
                </div>
                <div>
                  <Label htmlFor="sgst">SGST (%)</Label>
                  <Input
                    id="sgst"
                    type="number"
                    value={newRate.sgst}
                    onChange={(e) => setNewRate({...newRate, sgst: parseFloat(e.target.value)})}
                  />
                </div>
                <div>
                  <Label htmlFor="igst">IGST (%)</Label>
                  <Input
                    id="igst"
                    type="number"
                    value={newRate.igst}
                    onChange={(e) => setNewRate({...newRate, igst: parseFloat(e.target.value)})}
                  />
                </div>
                <div>
                  <Label htmlFor="utgst">UTGST (%)</Label>
                  <Input
                    id="utgst"
                    type="number"
                    value={newRate.utgst}
                    onChange={(e) => setNewRate({...newRate, utgst: parseFloat(e.target.value)})}
                  />
                </div>
              </div>
            </div>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowAddRate(false)}>
                Cancel
              </Button>
              <Button onClick={handleAddRate}>
                <Plus className="h-4 w-4 mr-2" />
                Add Rate
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Add HSN Dialog */}
        <Dialog open={showAddHSN} onOpenChange={setShowAddHSN}>
          <DialogContent className="max-w-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Plus className="h-5 w-5 text-blue-600" />
                Add New HSN Code
              </DialogTitle>
              <DialogDescription>
                Add a new HSN code for goods and services
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="hsnCode">HSN Code</Label>
                  <Input
                    id="hsnCode"
                    value={newHSN.code}
                    onChange={(e) => setNewHSN({...newHSN, code: e.target.value})}
                    placeholder="9987"
                  />
                </div>
                <div>
                  <Label htmlFor="hsnGstRate">GST Rate (%)</Label>
                  <Input
                    id="hsnGstRate"
                    type="number"
                    value={newHSN.gstRate}
                    onChange={(e) => setNewHSN({...newHSN, gstRate: parseFloat(e.target.value)})}
                  />
                </div>
                <div className="md:col-span-2">
                  <Label htmlFor="hsnDescription">Description</Label>
                  <Input
                    id="hsnDescription"
                    value={newHSN.description}
                    onChange={(e) => setNewHSN({...newHSN, description: e.target.value})}
                    placeholder="Business Support Services"
                  />
                </div>
              </div>
            </div>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowAddHSN(false)}>
                Cancel
              </Button>
              <Button onClick={handleAddHSN}>
                <Plus className="h-4 w-4 mr-2" />
                Add HSN Code
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Bulk Configuration Dialog */}
        <Dialog open={showBulkConfig} onOpenChange={setShowBulkConfig}>
          <DialogContent className="max-w-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5 text-purple-600" />
                Bulk GST Configuration
              </DialogTitle>
              <DialogDescription>
                Apply GST settings to multiple accounts at once
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div>
                <Label htmlFor="defaultGSTRate">Default GST Rate (%)</Label>
                <Select value={bulkConfig.defaultGSTRate.toString()} onValueChange={(value) => setBulkConfig({...bulkConfig, defaultGSTRate: parseFloat(value)})}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="0">0%</SelectItem>
                    <SelectItem value="5">5%</SelectItem>
                    <SelectItem value="12">12%</SelectItem>
                    <SelectItem value="18">18%</SelectItem>
                    <SelectItem value="28">28%</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <Label htmlFor="defaultHSNCode">Default HSN Code</Label>
                <Input
                  id="defaultHSNCode"
                  value={bulkConfig.defaultHSNCode}
                  onChange={(e) => setBulkConfig({...bulkConfig, defaultHSNCode: e.target.value})}
                  placeholder="9987"
                />
              </div>
              
              <div className="space-y-2">
                <Label>Apply to:</Label>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      id="applyToSales" 
                      checked={bulkConfig.applyToSales}
                      onCheckedChange={(checked) => setBulkConfig({...bulkConfig, applyToSales: checked as boolean})}
                    />
                    <Label htmlFor="applyToSales">Sales Accounts</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      id="applyToPurchase" 
                      checked={bulkConfig.applyToPurchase}
                      onCheckedChange={(checked) => setBulkConfig({...bulkConfig, applyToPurchase: checked as boolean})}
                    />
                    <Label htmlFor="applyToPurchase">Purchase Accounts</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      id="applyToExpenses" 
                      checked={bulkConfig.applyToExpenses}
                      onCheckedChange={(checked) => setBulkConfig({...bulkConfig, applyToExpenses: checked as boolean})}
                    />
                    <Label htmlFor="applyToExpenses">Expense Accounts</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      id="applyToAssets" 
                      checked={bulkConfig.applyToAssets}
                      onCheckedChange={(checked) => setBulkConfig({...bulkConfig, applyToAssets: checked as boolean})}
                    />
                    <Label htmlFor="applyToAssets">Asset Accounts</Label>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowBulkConfig(false)}>
                Cancel
              </Button>
              <Button onClick={handleBulkConfig}>
                <Settings className="h-4 w-4 mr-2" />
                Apply Changes
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Export Dialog */}
        <Dialog open={showExport} onOpenChange={setShowExport}>
          <DialogContent className="max-w-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Download className="h-5 w-5 text-orange-600" />
                Export GST Configuration
              </DialogTitle>
              <DialogDescription>
                Choose export format and options for your GST configuration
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
                    <Checkbox id="includeSettings" defaultChecked />
                    <Label htmlFor="includeSettings">Include GST Settings</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeRates" defaultChecked />
                    <Label htmlFor="includeRates">Include GST Rates</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeHSN" defaultChecked />
                    <Label htmlFor="includeHSN">Include HSN Codes</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeMapping" defaultChecked />
                    <Label htmlFor="includeMapping">Include Account Mapping</Label>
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
                Export Configuration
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

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-semibold">Account Code</th>
                        <th className="text-left py-3 px-4 font-semibold">Account Name</th>
                        <th className="text-left py-3 px-4 font-semibold">GST Applicable</th>
                        <th className="text-left py-3 px-4 font-semibold">GST Rate</th>
                        <th className="text-left py-3 px-4 font-semibold">HSN Code</th>
                      </tr>
                    </thead>
                    <tbody>
                      {accountMapping.map((account, index) => (
                        <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                          <td className="py-3 px-4 font-mono">{account.code}</td>
                          <td className="py-3 px-4">{account.name}</td>
                          <td className="py-3 px-4">
                            {account.gstApplicable ? (
                              <Badge className="bg-green-100 text-green-800">Yes</Badge>
                            ) : (
                              <Badge className="bg-gray-100 text-gray-800">No</Badge>
                            )}
                          </td>
                          <td className="py-3 px-4 font-mono">
                            {account.gstApplicable ? `${account.gstRate}%` : 'N/A'}
                          </td>
                          <td className="py-3 px-4 font-mono">
                            {account.gstApplicable ? account.hsnCode : 'N/A'}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>

            {/* GST Summary */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <PieChart className="h-5 w-5 text-green-600" />
                  GST Summary
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">
                      {accountMapping.length}
                    </div>
                    <div className="text-sm text-gray-600">Total Accounts</div>
                  </div>
                  <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">
                      {accountMapping.filter(a => a.gstApplicable).length}
                    </div>
                    <div className="text-sm text-gray-600">GST Applicable</div>
                  </div>
                  <div className="text-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <div className="text-2xl font-bold text-gray-600">
                      {accountMapping.filter(a => !a.gstApplicable).length}
                    </div>
                    <div className="text-sm text-gray-600">Non-GST Accounts</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Add Rate Dialog */}
        <Dialog open={showAddRate} onOpenChange={setShowAddRate}>
          <DialogContent className="max-w-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Plus className="h-5 w-5 text-orange-600" />
                Add New GST Rate
              </DialogTitle>
              <DialogDescription>
                Add a new GST rate configuration
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="rate">GST Rate (%)</Label>
                  <Input
                    id="rate"
                    type="number"
                    value={newRate.rate}
                    onChange={(e) => setNewRate({...newRate, rate: parseFloat(e.target.value)})}
                  />
                </div>
                <div>
                  <Label htmlFor="description">Description</Label>
                  <Input
                    id="description"
                    value={newRate.description}
                    onChange={(e) => setNewRate({...newRate, description: e.target.value})}
                  />
                </div>
                <div>
                  <Label htmlFor="cgst">CGST (%)</Label>
                  <Input
                    id="cgst"
                    type="number"
                    value={newRate.cgst}
                    onChange={(e) => setNewRate({...newRate, cgst: parseFloat(e.target.value)})}
                  />
                </div>
                <div>
                  <Label htmlFor="sgst">SGST (%)</Label>
                  <Input
                    id="sgst"
                    type="number"
                    value={newRate.sgst}
                    onChange={(e) => setNewRate({...newRate, sgst: parseFloat(e.target.value)})}
                  />
                </div>
                <div>
                  <Label htmlFor="igst">IGST (%)</Label>
                  <Input
                    id="igst"
                    type="number"
                    value={newRate.igst}
                    onChange={(e) => setNewRate({...newRate, igst: parseFloat(e.target.value)})}
                  />
                </div>
                <div>
                  <Label htmlFor="utgst">UTGST (%)</Label>
                  <Input
                    id="utgst"
                    type="number"
                    value={newRate.utgst}
                    onChange={(e) => setNewRate({...newRate, utgst: parseFloat(e.target.value)})}
                  />
                </div>
              </div>
            </div>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowAddRate(false)}>
                Cancel
              </Button>
              <Button onClick={handleAddRate}>
                <Plus className="h-4 w-4 mr-2" />
                Add Rate
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Add HSN Dialog */}
        <Dialog open={showAddHSN} onOpenChange={setShowAddHSN}>
          <DialogContent className="max-w-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Plus className="h-5 w-5 text-blue-600" />
                Add New HSN Code
              </DialogTitle>
              <DialogDescription>
                Add a new HSN code for goods and services
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="hsnCode">HSN Code</Label>
                  <Input
                    id="hsnCode"
                    value={newHSN.code}
                    onChange={(e) => setNewHSN({...newHSN, code: e.target.value})}
                    placeholder="9987"
                  />
                </div>
                <div>
                  <Label htmlFor="hsnGstRate">GST Rate (%)</Label>
                  <Input
                    id="hsnGstRate"
                    type="number"
                    value={newHSN.gstRate}
                    onChange={(e) => setNewHSN({...newHSN, gstRate: parseFloat(e.target.value)})}
                  />
                </div>
                <div className="md:col-span-2">
                  <Label htmlFor="hsnDescription">Description</Label>
                  <Input
                    id="hsnDescription"
                    value={newHSN.description}
                    onChange={(e) => setNewHSN({...newHSN, description: e.target.value})}
                    placeholder="Business Support Services"
                  />
                </div>
              </div>
            </div>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowAddHSN(false)}>
                Cancel
              </Button>
              <Button onClick={handleAddHSN}>
                <Plus className="h-4 w-4 mr-2" />
                Add HSN Code
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Bulk Configuration Dialog */}
        <Dialog open={showBulkConfig} onOpenChange={setShowBulkConfig}>
          <DialogContent className="max-w-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5 text-purple-600" />
                Bulk GST Configuration
              </DialogTitle>
              <DialogDescription>
                Apply GST settings to multiple accounts at once
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div>
                <Label htmlFor="defaultGSTRate">Default GST Rate (%)</Label>
                <Select value={bulkConfig.defaultGSTRate.toString()} onValueChange={(value) => setBulkConfig({...bulkConfig, defaultGSTRate: parseFloat(value)})}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="0">0%</SelectItem>
                    <SelectItem value="5">5%</SelectItem>
                    <SelectItem value="12">12%</SelectItem>
                    <SelectItem value="18">18%</SelectItem>
                    <SelectItem value="28">28%</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <Label htmlFor="defaultHSNCode">Default HSN Code</Label>
                <Input
                  id="defaultHSNCode"
                  value={bulkConfig.defaultHSNCode}
                  onChange={(e) => setBulkConfig({...bulkConfig, defaultHSNCode: e.target.value})}
                  placeholder="9987"
                />
              </div>
              
              <div className="space-y-2">
                <Label>Apply to:</Label>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      id="applyToSales" 
                      checked={bulkConfig.applyToSales}
                      onCheckedChange={(checked) => setBulkConfig({...bulkConfig, applyToSales: checked as boolean})}
                    />
                    <Label htmlFor="applyToSales">Sales Accounts</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      id="applyToPurchase" 
                      checked={bulkConfig.applyToPurchase}
                      onCheckedChange={(checked) => setBulkConfig({...bulkConfig, applyToPurchase: checked as boolean})}
                    />
                    <Label htmlFor="applyToPurchase">Purchase Accounts</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      id="applyToExpenses" 
                      checked={bulkConfig.applyToExpenses}
                      onCheckedChange={(checked) => setBulkConfig({...bulkConfig, applyToExpenses: checked as boolean})}
                    />
                    <Label htmlFor="applyToExpenses">Expense Accounts</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      id="applyToAssets" 
                      checked={bulkConfig.applyToAssets}
                      onCheckedChange={(checked) => setBulkConfig({...bulkConfig, applyToAssets: checked as boolean})}
                    />
                    <Label htmlFor="applyToAssets">Asset Accounts</Label>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowBulkConfig(false)}>
                Cancel
              </Button>
              <Button onClick={handleBulkConfig}>
                <Settings className="h-4 w-4 mr-2" />
                Apply Changes
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Export Dialog */}
        <Dialog open={showExport} onOpenChange={setShowExport}>
          <DialogContent className="max-w-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Download className="h-5 w-5 text-orange-600" />
                Export GST Configuration
              </DialogTitle>
              <DialogDescription>
                Choose export format and options for your GST configuration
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
                    <Checkbox id="includeSettings" defaultChecked />
                    <Label htmlFor="includeSettings">Include GST Settings</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeRates" defaultChecked />
                    <Label htmlFor="includeRates">Include GST Rates</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeHSN" defaultChecked />
                    <Label htmlFor="includeHSN">Include HSN Codes</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeMapping" defaultChecked />
                    <Label htmlFor="includeMapping">Include Account Mapping</Label>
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
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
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
  const [showAddHSN, setShowAddHSN] = useState(false)
  const [showBulkConfig, setShowBulkConfig] = useState(false)
  const [showExport, setShowExport] = useState(false)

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

  const handleAddRate = () => {
    setGSTRates([...gstRates, newRate])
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

  const handleAddHSN = () => {
    setHSNCodes([...hsnCodes, newHSN])
    setNewHSN({
      code: '',
      description: '',
      gstRate: 18,
      status: 'Active'
    })
    setShowAddHSN(false)
  }

  const handleBulkConfig = () => {
    // Apply bulk configuration logic here
    console.log('Applying bulk configuration:', bulkConfig)
    setShowBulkConfig(false)
  }

  
  const handleDownloadclassNameh4w4mr2ExportConfiguration = () => {
    console.log('<Download className="h-4 w-4 mr-2" />
                Export Configuration clicked');
    // TODO: Implement <Download className="h-4 w-4 mr-2" />
                Export Configuration functionality
  };
return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                <Percent className="h-8 w-8 text-orange-600" />
                GST Configuration
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                📊 Financial Management &gt; ⚙️ Settings &gt; 🧾 GST Configuration
              </p>
            </div>
            <div className="flex gap-2 items-center">
              <Button variant="outline" onClick={() => setShowExport(true)}>
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              <Button className="bg-orange-600 hover:bg-orange-700 text-white">
                <Save className="h-4 w-4 mr-2" />
                Save Settings
              </Button>
            </div>
          </div>
        </div>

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
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5 text-gray-500" />
                  GST Settings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="gstNumber">GST Registration Number</Label>
                    <Input
                      id="gstNumber"
                      value={gstSettings.gstNumber}
                      onChange={(e) => setGSTSettings({...gstSettings, gstNumber: e.target.value})}
                    />
                  </div>
                  <div>
                    <Label htmlFor="companyName">Company Name</Label>
                    <Input
                      id="companyName"
                      value={gstSettings.companyName}
                      onChange={(e) => setGSTSettings({...gstSettings, companyName: e.target.value})}
                    />
                  </div>
                  <div>
                    <Label htmlFor="gstRegistrationDate">GST Registration Date</Label>
                    <Input
                      id="gstRegistrationDate"
                      type="date"
                      value={gstSettings.gstRegistrationDate}
                      onChange={(e) => setGSTSettings({...gstSettings, gstRegistrationDate: e.target.value})}
                    />
                  </div>
                  <div>
                    <Label htmlFor="gstStatus">GST Status</Label>
                    <Select value={gstSettings.gstStatus} onValueChange={(value) => setGSTSettings({...gstSettings, gstStatus: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Active">Active</SelectItem>
                        <SelectItem value="Inactive">Inactive</SelectItem>
                        <SelectItem value="Suspended">Suspended</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="returnFilingFrequency">Return Filing Frequency</Label>
                    <Select value={gstSettings.returnFilingFrequency} onValueChange={(value) => setGSTSettings({...gstSettings, returnFilingFrequency: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Monthly">Monthly</SelectItem>
                        <SelectItem value="Quarterly">Quarterly</SelectItem>
                        <SelectItem value="Annually">Annually</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="returnFilingDueDate">Return Filing Due Date</Label>
                    <Input
                      id="returnFilingDueDate"
                      value={gstSettings.returnFilingDueDate}
                      onChange={(e) => setGSTSettings({...gstSettings, returnFilingDueDate: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold">Default GST Rates</h4>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div>
                      <Label htmlFor="defaultCGST">CGST (%)</Label>
                      <Input
                        id="defaultCGST"
                        type="number"
                        value={gstSettings.defaultCGST}
                        onChange={(e) => setGSTSettings({...gstSettings, defaultCGST: parseFloat(e.target.value)})}
                      />
                    </div>
                    <div>
                      <Label htmlFor="defaultSGST">SGST (%)</Label>
                      <Input
                        id="defaultSGST"
                        type="number"
                        value={gstSettings.defaultSGST}
                        onChange={(e) => setGSTSettings({...gstSettings, defaultSGST: parseFloat(e.target.value)})}
                      />
                    </div>
                    <div>
                      <Label htmlFor="defaultIGST">IGST (%)</Label>
                      <Input
                        id="defaultIGST"
                        type="number"
                        value={gstSettings.defaultIGST}
                        onChange={(e) => setGSTSettings({...gstSettings, defaultIGST: parseFloat(e.target.value)})}
                      />
                    </div>
                    <div>
                      <Label htmlFor="defaultUTGST">UTGST (%)</Label>
                      <Input
                        id="defaultUTGST"
                        type="number"
                        value={gstSettings.defaultUTGST}
                        onChange={(e) => setGSTSettings({...gstSettings, defaultUTGST: parseFloat(e.target.value)})}
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* GST Rates Tab */}
          <TabsContent value="rates" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Percent className="h-5 w-5 text-orange-600" />
                  GST Rate Configuration
                </CardTitle>
                <CardDescription>
                  Manage GST rates for different types of goods and services
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between items-center mb-4">
                  <div className="flex gap-2 items-center">
              <Button onClick={() => setShowAddRate(true)}>
                      <Plus className="h-4 w-4 mr-2" />
                      Add New Rate
                    </Button>
                    <Button variant="outline">
                      <Edit className="h-4 w-4 mr-2" />
                      Edit Rate
                    </Button>
                    <Button variant="outline" className="text-red-600">
                      <Trash2 className="h-4 w-4 mr-2" />
                      Delete Rate
                    </Button>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-semibold">GST Rate</th>
                        <th className="text-left py-3 px-4 font-semibold">CGST</th>
                        <th className="text-left py-3 px-4 font-semibold">SGST</th>
                        <th className="text-left py-3 px-4 font-semibold">IGST</th>
                        <th className="text-left py-3 px-4 font-semibold">UTGST</th>
                        <th className="text-left py-3 px-4 font-semibold">Description</th>
                        <th className="text-left py-3 px-4 font-semibold">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {gstRates.map((rate, index) => (
                        <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                          <td className="py-3 px-4 font-mono">{rate.rate}%</td>
                          <td className="py-3 px-4 font-mono">{rate.cgst}%</td>
                          <td className="py-3 px-4 font-mono">{rate.sgst}%</td>
                          <td className="py-3 px-4 font-mono">{rate.igst}%</td>
                          <td className="py-3 px-4 font-mono">{rate.utgst}%</td>
                          <td className="py-3 px-4">{rate.description}</td>
                          <td className="py-3 px-4">{getStatusBadge(rate.status)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* HSN Codes Tab */}
          <TabsContent value="hsn" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Hash className="h-5 w-5 text-blue-600" />
                  HSN Code Management
                </CardTitle>
                <CardDescription>
                  Manage HSN codes for different goods and services
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between items-center mb-4">
                  <div className="flex gap-2 items-center">
              <Button onClick={() => setShowAddHSN(true)}>
                      <Plus className="h-4 w-4 mr-2" />
                      Add HSN Code
                    </Button>
                    <Button variant="outline">
                      <Upload className="h-4 w-4 mr-2" />
                      Import HSN Codes
                    </Button>
                    <Button variant="outline">
                      <Search className="h-4 w-4 mr-2" />
                      Search HSN
                    </Button>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-semibold">HSN Code</th>
                        <th className="text-left py-3 px-4 font-semibold">Description</th>
                        <th className="text-left py-3 px-4 font-semibold">GST Rate</th>
                        <th className="text-left py-3 px-4 font-semibold">Status</th>
                        <th className="text-left py-3 px-4 font-semibold">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {hsnCodes.map((hsn, index) => (
                        <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                          <td className="py-3 px-4 font-mono">{hsn.code}</td>
                          <td className="py-3 px-4">{hsn.description}</td>
                          <td className="py-3 px-4 font-mono">{hsn.gstRate}%</td>
                          <td className="py-3 px-4">{getStatusBadge(hsn.status)}</td>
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
              </CardContent>
            </Card>
          </TabsContent>

          {/* Account Mapping Tab */}
          <TabsContent value="mapping" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Database className="h-5 w-5 text-purple-600" />
                  Account-GST Mapping
                </CardTitle>
                <CardDescription>
                  Map accounts to GST rates and HSN codes
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between items-center mb-4">
                  <div className="flex gap-2 items-center">
              <Button onClick={() => setShowBulkConfig(true)}>
                      <Settings className="h-4 w-4 mr-2" />
                      Bulk Configuration
                    </Button>
                    <Button variant="outline">
                      <Search className="h-4 w-4 mr-2" />
                      Search Accounts
                    </Button>
                    <Button variant="outline">
                      <Download className="h-4 w-4 mr-2" />
                      Export Mapping
                    </Button>
                    <Button variant="outline">
                      <RefreshCw className="h-4 w-4 mr-2" />
                      Refresh
                    </Button>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-semibold">Account Code</th>
                        <th className="text-left py-3 px-4 font-semibold">Account Name</th>
                        <th className="text-left py-3 px-4 font-semibold">GST Applicable</th>
                        <th className="text-left py-3 px-4 font-semibold">GST Rate</th>
                        <th className="text-left py-3 px-4 font-semibold">HSN Code</th>
                      </tr>
                    </thead>
                    <tbody>
                      {accountMapping.map((account, index) => (
                        <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                          <td className="py-3 px-4 font-mono">{account.code}</td>
                          <td className="py-3 px-4">{account.name}</td>
                          <td className="py-3 px-4">
                            {account.gstApplicable ? (
                              <Badge className="bg-green-100 text-green-800">Yes</Badge>
                            ) : (
                              <Badge className="bg-gray-100 text-gray-800">No</Badge>
                            )}
                          </td>
                          <td className="py-3 px-4 font-mono">
                            {account.gstApplicable ? `${account.gstRate}%` : 'N/A'}
                          </td>
                          <td className="py-3 px-4 font-mono">
                            {account.gstApplicable ? account.hsnCode : 'N/A'}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>

            {/* GST Summary */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <PieChart className="h-5 w-5 text-green-600" />
                  GST Summary
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">
                      {accountMapping.length}
                    </div>
                    <div className="text-sm text-gray-600">Total Accounts</div>
                  </div>
                  <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">
                      {accountMapping.filter(a => a.gstApplicable).length}
                    </div>
                    <div className="text-sm text-gray-600">GST Applicable</div>
                  </div>
                  <div className="text-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <div className="text-2xl font-bold text-gray-600">
                      {accountMapping.filter(a => !a.gstApplicable).length}
                    </div>
                    <div className="text-sm text-gray-600">Non-GST Accounts</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Add Rate Dialog */}
        <Dialog open={showAddRate} onOpenChange={setShowAddRate}>
          <DialogContent className="max-w-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Plus className="h-5 w-5 text-orange-600" />
                Add New GST Rate
              </DialogTitle>
              <DialogDescription>
                Add a new GST rate configuration
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="rate">GST Rate (%)</Label>
                  <Input
                    id="rate"
                    type="number"
                    value={newRate.rate}
                    onChange={(e) => setNewRate({...newRate, rate: parseFloat(e.target.value)})}
                  />
                </div>
                <div>
                  <Label htmlFor="description">Description</Label>
                  <Input
                    id="description"
                    value={newRate.description}
                    onChange={(e) => setNewRate({...newRate, description: e.target.value})}
                  />
                </div>
                <div>
                  <Label htmlFor="cgst">CGST (%)</Label>
                  <Input
                    id="cgst"
                    type="number"
                    value={newRate.cgst}
                    onChange={(e) => setNewRate({...newRate, cgst: parseFloat(e.target.value)})}
                  />
                </div>
                <div>
                  <Label htmlFor="sgst">SGST (%)</Label>
                  <Input
                    id="sgst"
                    type="number"
                    value={newRate.sgst}
                    onChange={(e) => setNewRate({...newRate, sgst: parseFloat(e.target.value)})}
                  />
                </div>
                <div>
                  <Label htmlFor="igst">IGST (%)</Label>
                  <Input
                    id="igst"
                    type="number"
                    value={newRate.igst}
                    onChange={(e) => setNewRate({...newRate, igst: parseFloat(e.target.value)})}
                  />
                </div>
                <div>
                  <Label htmlFor="utgst">UTGST (%)</Label>
                  <Input
                    id="utgst"
                    type="number"
                    value={newRate.utgst}
                    onChange={(e) => setNewRate({...newRate, utgst: parseFloat(e.target.value)})}
                  />
                </div>
              </div>
            </div>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowAddRate(false)}>
                Cancel
              </Button>
              <Button onClick={handleAddRate}>
                <Plus className="h-4 w-4 mr-2" />
                Add Rate
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Add HSN Dialog */}
        <Dialog open={showAddHSN} onOpenChange={setShowAddHSN}>
          <DialogContent className="max-w-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Plus className="h-5 w-5 text-blue-600" />
                Add New HSN Code
              </DialogTitle>
              <DialogDescription>
                Add a new HSN code for goods and services
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="hsnCode">HSN Code</Label>
                  <Input
                    id="hsnCode"
                    value={newHSN.code}
                    onChange={(e) => setNewHSN({...newHSN, code: e.target.value})}
                    placeholder="9987"
                  />
                </div>
                <div>
                  <Label htmlFor="hsnGstRate">GST Rate (%)</Label>
                  <Input
                    id="hsnGstRate"
                    type="number"
                    value={newHSN.gstRate}
                    onChange={(e) => setNewHSN({...newHSN, gstRate: parseFloat(e.target.value)})}
                  />
                </div>
                <div className="md:col-span-2">
                  <Label htmlFor="hsnDescription">Description</Label>
                  <Input
                    id="hsnDescription"
                    value={newHSN.description}
                    onChange={(e) => setNewHSN({...newHSN, description: e.target.value})}
                    placeholder="Business Support Services"
                  />
                </div>
              </div>
            </div>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowAddHSN(false)}>
                Cancel
              </Button>
              <Button onClick={handleAddHSN}>
                <Plus className="h-4 w-4 mr-2" />
                Add HSN Code
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Bulk Configuration Dialog */}
        <Dialog open={showBulkConfig} onOpenChange={setShowBulkConfig}>
          <DialogContent className="max-w-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5 text-purple-600" />
                Bulk GST Configuration
              </DialogTitle>
              <DialogDescription>
                Apply GST settings to multiple accounts at once
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div>
                <Label htmlFor="defaultGSTRate">Default GST Rate (%)</Label>
                <Select value={bulkConfig.defaultGSTRate.toString()} onValueChange={(value) => setBulkConfig({...bulkConfig, defaultGSTRate: parseFloat(value)})}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="0">0%</SelectItem>
                    <SelectItem value="5">5%</SelectItem>
                    <SelectItem value="12">12%</SelectItem>
                    <SelectItem value="18">18%</SelectItem>
                    <SelectItem value="28">28%</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <Label htmlFor="defaultHSNCode">Default HSN Code</Label>
                <Input
                  id="defaultHSNCode"
                  value={bulkConfig.defaultHSNCode}
                  onChange={(e) => setBulkConfig({...bulkConfig, defaultHSNCode: e.target.value})}
                  placeholder="9987"
                />
              </div>
              
              <div className="space-y-2">
                <Label>Apply to:</Label>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      id="applyToSales" 
                      checked={bulkConfig.applyToSales}
                      onCheckedChange={(checked) => setBulkConfig({...bulkConfig, applyToSales: checked as boolean})}
                    />
                    <Label htmlFor="applyToSales">Sales Accounts</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      id="applyToPurchase" 
                      checked={bulkConfig.applyToPurchase}
                      onCheckedChange={(checked) => setBulkConfig({...bulkConfig, applyToPurchase: checked as boolean})}
                    />
                    <Label htmlFor="applyToPurchase">Purchase Accounts</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      id="applyToExpenses" 
                      checked={bulkConfig.applyToExpenses}
                      onCheckedChange={(checked) => setBulkConfig({...bulkConfig, applyToExpenses: checked as boolean})}
                    />
                    <Label htmlFor="applyToExpenses">Expense Accounts</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      id="applyToAssets" 
                      checked={bulkConfig.applyToAssets}
                      onCheckedChange={(checked) => setBulkConfig({...bulkConfig, applyToAssets: checked as boolean})}
                    />
                    <Label htmlFor="applyToAssets">Asset Accounts</Label>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowBulkConfig(false)}>
                Cancel
              </Button>
              <Button onClick={handleBulkConfig}>
                <Settings className="h-4 w-4 mr-2" />
                Apply Changes
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Export Dialog */}
        <Dialog open={showExport} onOpenChange={setShowExport}>
          <DialogContent className="max-w-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Download className="h-5 w-5 text-orange-600" />
                Export GST Configuration
              </DialogTitle>
              <DialogDescription>
                Choose export format and options for your GST configuration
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
                    <Checkbox id="includeSettings" defaultChecked />
                    <Label htmlFor="includeSettings">Include GST Settings</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeRates" defaultChecked />
                    <Label htmlFor="includeRates">Include GST Rates</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeHSN" defaultChecked />
                    <Label htmlFor="includeHSN">Include HSN Codes</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeMapping" defaultChecked />
                    <Label htmlFor="includeMapping">Include Account Mapping</Label>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowExport(false)}>
                Cancel
              </Button>
              <Button onClick={handleDownloadclassNameh4w4mr2ExportConfiguration}>
                <Download className="h-4 w-4 mr-2" />
                Export Configuration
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
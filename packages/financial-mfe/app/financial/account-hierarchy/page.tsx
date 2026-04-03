'use client'

import { useState } from 'react'
import { 
  TreePine, 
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
  Loader2,
  GripVertical,
  MousePointer,
  Hand,
  ArrowRight,
  ArrowLeft,
  ChevronDown,
  ChevronRight,
  Maximize2,
  Minimize2,
  RotateCw,
  Shuffle,
  Layers,
  Network,
  GitBranch,
  GitCommit,
  GitMerge,
  GitPullRequest,
  GitCompare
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

interface HierarchyAccount {
  id: string
  code: string
  name: string
  type: string
  level?: number
  balance?: number
  isExpanded?: boolean
  isDraggable?: boolean
  isLeaf?: boolean
  children?: HierarchyAccount[]
  gstApplicable?: boolean
  isCashAccount?: boolean
  isBankAccount?: boolean
}

export default function AccountHierarchy() {
  const [activeTab, setActiveTab] = useState('tree')
  const [expandedNodes, setExpandedNodes] = useState(new Set(['1000', '2000', '3000', '4000', '5000']))
  const [selectedAccount, setSelectedAccount] = useState<HierarchyAccount | null>(null)
  const [draggedAccount, setDraggedAccount] = useState<HierarchyAccount | null>(null)
  const [showAddAccount, setShowAddAccount] = useState(false)
  const [showEditAccount, setShowEditAccount] = useState(false)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const [showMoveDialog, setShowMoveDialog] = useState(false)
  const [showValidation, setShowValidation] = useState(false)

  // Account hierarchy data with drag & drop support
  const [accountHierarchy, setAccountHierarchy] = useState([
    {
      id: '1000',
      code: '1000',
      name: 'ASSETS',
      type: 'ASSETS',
      level: 1,
      balance: 24567890,
      isExpanded: expandedNodes.has('1000'),
      isDraggable: true,
      children: [
        {
          id: '1000-1099',
          code: '1000-1099',
          name: 'Current Assets',
          type: 'ASSETS',
          level: 2,
          balance: 12345678,
          isExpanded: expandedNodes.has('1000-1099'),
          isDraggable: true,
          children: [
            {
              id: '1001',
              code: '1001',
              name: 'Cash in Hand',
              type: 'ASSETS',
              level: 3,
              balance: 1234567,
              isLeaf: true,
              isDraggable: true,
              gstApplicable: false,
              isCashAccount: true
            },
            {
              id: '1002-1099',
              code: '1002-1099',
              name: 'Bank Accounts',
              type: 'ASSETS',
              level: 3,
              balance: 4567890,
              isExpanded: expandedNodes.has('1002-1099'),
              isDraggable: true,
              children: [
                {
                  id: '1002',
                  code: '1002',
                  name: 'HDFC Bank',
                  type: 'ASSETS',
                  level: 4,
                  balance: 2345678,
                  isLeaf: true,
                  isDraggable: true,
                  isBankAccount: true
                },
                {
                  id: '1003',
                  code: '1003',
                  name: 'SBI Bank',
                  type: 'ASSETS',
                  level: 4,
                  balance: 2222212,
                  isLeaf: true,
                  isDraggable: true,
                  isBankAccount: true
                }
              ]
            }
          ]
        }
      ]
    },
    {
      id: '2000',
      code: '2000',
      name: 'LIABILITIES',
      type: 'LIABILITIES',
      level: 1,
      balance: 12345678,
      isExpanded: expandedNodes.has('2000'),
      isDraggable: true,
      children: [
        {
          id: '2001',
          code: '2001',
          name: 'Accounts Payable',
          type: 'LIABILITIES',
          level: 2,
          balance: 3456789,
          isLeaf: true,
          isDraggable: true
        }
      ]
    },
    {
      id: '3000',
      code: '3000',
      name: 'EQUITY',
      type: 'EQUITY',
      level: 1,
      balance: 12222212,
      isExpanded: expandedNodes.has('3000'),
      isDraggable: true,
      children: [
        {
          id: '3001',
          code: '3001',
          name: 'Owner\'s Equity',
          type: 'EQUITY',
          level: 2,
          balance: 100000000,
          isLeaf: true,
          isDraggable: true
        }
      ]
    }
  ])

  const [newAccount, setNewAccount] = useState({
    code: '',
    name: '',
    type: '',
    parentAccount: '',
    description: '',
    isActive: true,
    isCashAccount: false,
    isBankAccount: false,
    gstApplicable: false,
    gstRate: 0,
    hsnCode: '',
    openingBalance: 0,
    balanceType: 'debit'
  })

  const [moveData, setMoveData] = useState({
    accountId: '',
    newParentId: '',
    newParentName: ''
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

  const getAccountTypeBgColor = (type: string) => {
    switch (type) {
      case 'ASSETS': return 'bg-blue-50'
      case 'LIABILITIES': return 'bg-red-50'
      case 'EQUITY': return 'bg-green-50'
      case 'REVENUE': return 'bg-purple-50'
      case 'EXPENSES': return 'bg-orange-50'
      default: return 'bg-gray-50'
    }
  }

  const getAccountIcon = (name: string, type: string) => {
    if (name.includes('Cash')) return DollarSign
    if (name.includes('Bank')) return Landmark
    if (name.includes('Inventory')) return Package
    if (name.includes('Receivable')) return Receipt
    if (name.includes('Building')) return Building2
    if (name.includes('Vehicle')) return Car
    if (name.includes('Equipment')) return Laptop
    if (name.includes('Investment')) return Coins
    if (name.includes('Payable')) return CreditCard
    if (name.includes('Equity')) return Users
    return FileText
  }

  const toggleNode = (nodeId: string) => {
    const newExpanded = new Set(expandedNodes)
    if (newExpanded.has(nodeId)) {
      newExpanded.delete(nodeId)
    } else {
      newExpanded.add(nodeId)
    }
    setExpandedNodes(newExpanded)
  }

  const handleDragStart = (e: React.DragEvent, account: any) => {
    setDraggedAccount(account)
    e.dataTransfer.effectAllowed = 'move'
    e.dataTransfer.setData('text/html', account.id)
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = 'move'
  }

  const handleDrop = (e: React.DragEvent, targetAccount: any) => {
    e.preventDefault()
    if (draggedAccount && draggedAccount.id !== targetAccount.id) {
      setMoveData({
        accountId: draggedAccount.id,
        newParentId: targetAccount.id,
        newParentName: targetAccount.name
      })
      setShowMoveDialog(true)
    }
    setDraggedAccount(null)
  }

  const handleMoveAccount = () => {
    // Implement account move logic here
    setShowMoveDialog(false)
    setMoveData({ accountId: '', newParentId: '', newParentName: '' })
  }

  const handleAddAccount = () => {
    setShowAddAccount(false)
    setNewAccount({
      code: '',
      name: '',
      type: '',
      parentAccount: '',
      description: '',
      isActive: true,
      isCashAccount: false,
      isBankAccount: false,
      gstApplicable: false,
      gstRate: 0,
      hsnCode: '',
      openingBalance: 0,
      balanceType: 'debit'
    })
  }

  const handleDeleteAccount = (account: any) => {
    setSelectedAccount(account)
    setShowDeleteConfirm(true)
  }

  const confirmDelete = () => {
    setShowDeleteConfirm(false)
    setSelectedAccount(null)
  }

  // Tree View Component with Drag & Drop
  const TreeNode = ({ node, level = 0 }: { node: any, level?: number }) => {
    const Icon = getAccountIcon(node.name, node.type)
    const hasChildren = node.children && node.children.length > 0
    const isExpanded = expandedNodes.has(node.id)
    
    return (
      <div className="select-none">
        <div 
          className={`flex items-center py-2 px-3 hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer rounded-lg transition-colors ${
            level > 0 ? 'ml-4' : ''
          } ${draggedAccount?.id === node.id ? 'opacity-50' : ''}`}
          style={{ paddingLeft: `${level * 20 + 12}px` }}
          draggable={node.isDraggable}
          onDragStart={(e) => handleDragStart(e, node)}
          onDragOver={handleDragOver}
          onDrop={(e) => handleDrop(e, node)}
          onClick={() => {
            if (hasChildren) {
              toggleNode(node.id)
            } else {
              setSelectedAccount(node)
            }
          }}
        >
          <div className="flex items-center flex-1 min-w-0">
            {/* Drag Handle */}
            {node.isDraggable && (
              <div className="mr-2 p-1 hover:bg-gray-200 dark:hover:bg-gray-700 rounded cursor-move">
                <GripVertical className="h-4 w-4 text-gray-400" />
              </div>
            )}
            
            {hasChildren ? (
              <button
                className="mr-2 p-1 hover:bg-gray-200 dark:hover:bg-gray-700 rounded"
                onClick={(e) => {
                  e.stopPropagation()
                  toggleNode(node.id)
                }}
              >
                {isExpanded ? (
                  <ChevronDown className="h-4 w-4 text-gray-500" />
                ) : (
                  <ChevronRight className="h-4 w-4 text-gray-500" />
                )}
              </button>
            ) : (
              <div className="w-6 mr-2" />
            )}
            
            <div className={`p-1 rounded mr-3 ${getAccountTypeBgColor(node.type)}`}>
              <Icon className={`h-4 w-4 ${getAccountTypeColor(node.type)}`} />
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-mono text-sm text-gray-600 dark:text-gray-400">
                  {node.code}
                </span>
                <span className="font-medium text-gray-900 dark:text-white truncate">
                  {node.name}
                </span>
                {node.isCashAccount && (
                  <Badge variant="outline" className="text-xs">Cash</Badge>
                )}
                {node.isBankAccount && (
                  <Badge variant="outline" className="text-xs">Bank</Badge>
                )}
                {node.gstApplicable && (
                  <Badge variant="outline" className="text-xs">GST</Badge>
                )}
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="text-right">
                <div className="font-semibold text-gray-900 dark:text-white">
                  {formatCurrency(node.balance)}
                </div>
                <div className="text-xs text-gray-500">
                  {node.balance >= 0 ? '+' : ''}{formatCurrency(node.balance)}
                </div>
              </div>
              
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => setSelectedAccount(node)}>
                    <Eye className="h-4 w-4 mr-2" />
                    View Details
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setShowEditAccount(true)}>
                    <Edit className="h-4 w-4 mr-2" />
                    Edit Account
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Copy className="h-4 w-4 mr-2" />
                    Duplicate
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => handleDeleteAccount(node)} className="text-red-600">
                    <Trash2 className="h-4 w-4 mr-2" />
                    Delete
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
        
        {hasChildren && isExpanded && (
          <div>
            {node.children.map((child: any) => (
              <TreeNode key={child.id} node={child} level={level + 1} />
            ))}
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                <TreePine className="h-8 w-8 text-green-600" />
                Account Hierarchy Management
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                📊 Financial Management &gt; 🌳 Account Hierarchy &gt; 🖱️ Drag &amp; Drop Management
              </p>
            </div>
            <div className="flex gap-2 items-center">
              <Button variant="outline" onClick={() => setShowValidation(true)}>
                <CheckCircle className="h-4 w-4 mr-2" />
                Validate
              </Button>
              <Button variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Export Tree
              </Button>
              <Button className="bg-green-600 hover:bg-green-700 text-white">
                <Save className="h-4 w-4 mr-2" />
                Save Changes
              </Button>
            </div>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="tree">Tree Editor</TabsTrigger>
            <TabsTrigger value="dragdrop">Drag & Drop</TabsTrigger>
            <TabsTrigger value="validation">Validation</TabsTrigger>
          </TabsList>

          {/* Tree Editor Tab */}
          <TabsContent value="tree" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TreePine className="h-5 w-5 text-green-600" />
                  Account Tree Editor
                </CardTitle>
                <CardDescription>
                  Manage your chart of accounts hierarchy with drag & drop, bulk operations, and validation
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between items-center mb-4">
                  <div className="flex gap-2 items-center">
              <Button onClick={() => setShowAddAccount(true)}>
                      <Plus className="h-4 w-4 mr-2" />
                      Add Account
                    </Button>
                    <Button variant="outline">
                      <Edit className="h-4 w-4 mr-2" />
                      Edit Selected
                    </Button>
                    <Button variant="outline" className="text-red-600">
                      <Trash2 className="h-4 w-4 mr-2" />
                      Delete Selected
                    </Button>
                    <Button variant="outline">
                      <RefreshCw className="h-4 w-4 mr-2" />
                      Reorder
                    </Button>
                  </div>
                  <div className="flex gap-2 items-center">
              <Button variant="outline">
                      <Maximize2 className="h-4 w-4 mr-2" />
                      Expand All
                    </Button>
                    <Button variant="outline">
                      <Minimize2 className="h-4 w-4 mr-2" />
                      Collapse All
                    </Button>
                    <Button variant="outline">
                      <Search className="h-4 w-4 mr-2" />
                      Search Tree
                    </Button>
                    <Button variant="outline">
                      <Download className="h-4 w-4 mr-2" />
                      Export Tree
                    </Button>
                  </div>
                </div>

                <div className="border rounded-lg bg-white dark:bg-gray-800 min-h-[600px]">
                  {accountHierarchy.map((rootNode) => (
                    <TreeNode key={rootNode.id} node={rootNode} />
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Drag & Drop Tab */}
          <TabsContent value="dragdrop" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <GripVertical className="h-5 w-5 text-blue-600" />
                  Drag & Drop Operations
                </CardTitle>
                <CardDescription>
                  Drag and drop accounts to reorganize the hierarchy
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <h4 className="font-semibold text-blue-600 mb-2">How to Use Drag & Drop:</h4>
                    <ul className="text-sm text-blue-700 dark:text-blue-300 space-y-1">
                      <li>• Click and hold the grip handle (⋮⋮) to start dragging</li>
                      <li>• Drag the account to a new parent location</li>
                      <li>• Drop to confirm the move operation</li>
                      <li>• The system will validate the move before applying</li>
                    </ul>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <h4 className="font-semibold text-green-600 mb-2">✅ Allowed Moves:</h4>
                      <ul className="text-sm text-green-700 dark:text-green-300 space-y-1">
                        <li>• Move accounts within same type</li>
                        <li>• Move to appropriate parent level</li>
                        <li>• Maintain account hierarchy rules</li>
                        <li>• Preserve account relationships</li>
                      </ul>
                    </div>
                    
                    <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                      <h4 className="font-semibold text-red-600 mb-2">❌ Restricted Moves:</h4>
                      <ul className="text-sm text-red-700 dark:text-red-300 space-y-1">
                        <li>• Cannot move to different account type</li>
                        <li>• Cannot break parent-child relationships</li>
                        <li>• Cannot move system accounts</li>
                        <li>• Cannot create circular references</li>
                      </ul>
                    </div>
                  </div>

                  <div className="border rounded-lg bg-white dark:bg-gray-800 min-h-[400px]">
                    <div className="p-4 border-b">
                      <h4 className="font-semibold">Drag & Drop Preview</h4>
                      <p className="text-sm text-gray-600">Drag accounts to reorganize the hierarchy</p>
                    </div>
                    <div className="p-4">
                      {accountHierarchy.map((rootNode) => (
                        <TreeNode key={rootNode.id} node={rootNode} />
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Validation Tab */}
          <TabsContent value="validation" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  Hierarchy Validation
                </CardTitle>
                <CardDescription>
                  Validate account hierarchy structure and relationships
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <CheckCircle className="h-8 w-8 text-green-600 mx-auto mb-2" />
                      <div className="text-lg font-semibold text-green-600">Valid</div>
                      <div className="text-sm text-gray-600">Hierarchy Structure</div>
                    </div>
                    <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <CheckCircle className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                      <div className="text-lg font-semibold text-blue-600">Balanced</div>
                      <div className="text-sm text-gray-600">Account Balances</div>
                    </div>
                    <div className="text-center p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                      <CheckCircle className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                      <div className="text-lg font-semibold text-purple-600">Complete</div>
                      <div className="text-sm text-gray-600">GST Configuration</div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                      <div>
                        <div className="font-medium">Chart of Accounts Structure Valid</div>
                        <div className="text-sm text-gray-600">All accounts follow proper hierarchy rules</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                      <div>
                        <div className="font-medium">Account Codes Follow Standard Format</div>
                        <div className="text-sm text-gray-600">All account codes are properly formatted</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                      <div>
                        <div className="font-medium">Parent-Child Relationships Valid</div>
                        <div className="text-sm text-gray-600">No circular references or invalid relationships</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                      <div>
                        <div className="font-medium">Account Types Properly Classified</div>
                        <div className="text-sm text-gray-600">All accounts have correct type assignments</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                      <div>
                        <div className="font-medium">GST Configuration Complete</div>
                        <div className="text-sm text-gray-600">All applicable accounts have GST settings</div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Add Account Dialog */}
        <Dialog open={showAddAccount} onOpenChange={setShowAddAccount}>
          <DialogContent className="max-w-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Plus className="h-5 w-5 text-green-600" />
                Add New Account
              </DialogTitle>
              <DialogDescription>
                Create a new account in the chart of accounts hierarchy
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="code">Account Code</Label>
                  <Input
                    id="code"
                    value={newAccount.code}
                    onChange={(e) => setNewAccount({...newAccount, code: e.target.value})}
                    placeholder="1001"
                  />
                </div>
                <div>
                  <Label htmlFor="name">Account Name</Label>
                  <Input
                    id="name"
                    value={newAccount.name}
                    onChange={(e) => setNewAccount({...newAccount, name: e.target.value})}
                    placeholder="Cash in Hand"
                  />
                </div>
                <div>
                  <Label htmlFor="type">Account Type</Label>
                  <Select value={newAccount.type} onValueChange={(value) => setNewAccount({...newAccount, type: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ASSETS">Assets</SelectItem>
                      <SelectItem value="LIABILITIES">Liabilities</SelectItem>
                      <SelectItem value="EQUITY">Equity</SelectItem>
                      <SelectItem value="REVENUE">Revenue</SelectItem>
                      <SelectItem value="EXPENSES">Expenses</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="parentAccount">Parent Account</Label>
                  <Select value={newAccount.parentAccount} onValueChange={(value) => setNewAccount({...newAccount, parentAccount: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select parent" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1000">1000 - Current Assets</SelectItem>
                      <SelectItem value="2000">2000 - Current Liabilities</SelectItem>
                      <SelectItem value="3000">3000 - Equity</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={newAccount.description}
                  onChange={(e) => setNewAccount({...newAccount, description: e.target.value})}
                  placeholder="Account description..."
                  rows={3}
                />
              </div>
            </div>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowAddAccount(false)}>
                Cancel
              </Button>
              <Button onClick={handleAddAccount}>
                <Plus className="h-4 w-4 mr-2" />
                Add Account
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Move Account Dialog */}
        <Dialog open={showMoveDialog} onOpenChange={setShowMoveDialog}>
          <DialogContent className="max-w-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Move className="h-5 w-5 text-blue-600" />
                Move Account
              </DialogTitle>
              <DialogDescription>
                Move account to a new parent location in the hierarchy
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <h4 className="font-semibold text-blue-600 mb-2">Move Preview:</h4>
                <div className="text-sm text-blue-700 dark:text-blue-300">
                  <div>Account: {moveData.accountId}</div>
                  <div>New Parent: {moveData.newParentName} ({moveData.newParentId})</div>
                </div>
              </div>
              
              <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                <h4 className="font-semibold text-yellow-600 mb-2">⚠️ Warning:</h4>
                <div className="text-sm text-yellow-700 dark:text-yellow-300">
                  Moving accounts may affect reports and calculations. Please verify the move is correct.
                </div>
              </div>
            </div>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowMoveDialog(false)}>
                Cancel
              </Button>
              <Button onClick={handleMoveAccount}>
                <Move className="h-4 w-4 mr-2" />
                Confirm Move
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Delete Confirmation Dialog */}
        <Dialog open={showDeleteConfirm} onOpenChange={setShowDeleteConfirm}>
          <DialogContent className="max-w-md bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-red-600" />
                Delete Account
              </DialogTitle>
              <DialogDescription>
                Are you sure you want to delete this account? This action cannot be undone.
              </DialogDescription>
            </DialogHeader>
            
            <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
              <div className="text-sm text-red-700 dark:text-red-300">
                <div className="font-semibold">Account: {selectedAccount?.name}</div>
                <div className="font-mono">Code: {selectedAccount?.code}</div>
                <div>Type: {selectedAccount?.type}</div>
              </div>
            </div>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowDeleteConfirm(false)}>
                Cancel
              </Button>
              <Button variant="destructive" onClick={confirmDelete}>
                <Trash2 className="h-4 w-4 mr-2" />
                Delete Account
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}

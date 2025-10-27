'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Package, 
  Plus, 
  Search, 
  Download, 
  RefreshCw, 
  Eye, 
  CheckCircle, 
  ArrowLeft, 
  AlertTriangle,
  TrendingUp,
  Users,
  Clock,
  DollarSign,
  FileText,
  Settings
} from 'lucide-react'

export default function AssetRegisterDashboard() {
  const [activeTab, setActiveTab] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')

  // Mock data for assets
  const assets = [
    {
      id: 'AST001',
      name: 'Dell Laptop XPS 13',
      employee: 'John Doe',
      department: 'IT Department',
      issueDate: '15/01/2024',
      expectedReturn: '15/04/2024',
      status: 'Issued',
      value: '₹65,000',
      condition: 'Excellent'
    },
    {
      id: 'AST002',
      name: 'Office Chair',
      employee: 'Jane Smith',
      department: 'HR Department',
      issueDate: '10/01/2024',
      expectedReturn: '10/04/2024',
      status: 'Acknowledged',
      value: '₹15,000',
      condition: 'Good'
    },
    {
      id: 'AST003',
      name: 'HP Printer LaserJet',
      employee: 'Mike Wilson',
      department: 'Finance Department',
      issueDate: '05/01/2024',
      expectedReturn: '05/04/2024',
      status: 'Returned',
      value: '₹25,000',
      condition: 'Excellent'
    },
    {
      id: 'AST004',
      name: 'Projector Epson',
      employee: 'Sarah Lee',
      department: 'Marketing Department',
      issueDate: '01/01/2024',
      expectedReturn: '01/04/2024',
      status: 'Overdue',
      value: '₹45,000',
      condition: 'Good'
    },
    {
      id: 'AST005',
      name: 'Standing Desk',
      employee: 'Tom Brown',
      department: 'Operations',
      issueDate: '28/12/2023',
      expectedReturn: '28/03/2024',
      status: 'Returned',
      value: '₹35,000',
      condition: 'Excellent'
    }
  ]

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Issued':
        return <Badge variant="secondary" className="bg-blue-100 text-blue-800">Issued</Badge>
      case 'Acknowledged':
        return <Badge variant="secondary" className="bg-green-100 text-green-800">Acknowledged</Badge>
      case 'Returned':
        return <Badge variant="secondary" className="bg-gray-100 text-gray-800">Returned</Badge>
      case 'Overdue':
        return <Badge variant="destructive" className="bg-red-100 text-red-800">Overdue</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const filteredAssets = assets.filter(asset => 
    asset.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    asset.employee.toLowerCase().includes(searchTerm.toLowerCase()) ||
    asset.id.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-600 rounded-lg flex items-center justify-center shadow-lg">
                  <Package className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-orange-600">ASSET REGISTER</span>
                  <div className="w-2 h-2 bg-amber-500 rounded-full ml-1 animate-pulse"></div>
                </div>
              </div>
              <div>
                <p className="text-xs text-gray-600 font-medium">Employee Asset Management System</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="outline" size="sm">
                <Search className="w-4 h-4 mr-2" />
                Search
              </Button>
              <Button variant="outline" size="sm">
                <FileText className="w-4 h-4 mr-2" />
                Reports
              </Button>
              <Button variant="outline" size="sm">
                <Settings className="w-4 h-4 mr-2" />
                Settings
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-8 py-8">
        {/* Summary Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Total Assignments</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">234</div>
              <p className="text-xs text-gray-600">+12% from last month</p>
            </CardContent>
          </Card>

          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Issued Assets</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">89</div>
              <p className="text-xs text-gray-600">Active assignments</p>
            </CardContent>
          </Card>

          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Acknowledged</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">67</div>
              <p className="text-xs text-gray-600">Employee confirmed</p>
            </CardContent>
          </Card>

          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Returned</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-600">45</div>
              <p className="text-xs text-gray-600">Successfully returned</p>
            </CardContent>
          </Card>

          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Overdue</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">12</div>
              <p className="text-xs text-gray-600">Recovery required</p>
            </CardContent>
          </Card>
        </div>

        {/* Asset Register Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4 bg-white/80 backdrop-blur-sm">
            <TabsTrigger value="all">All Assets</TabsTrigger>
            <TabsTrigger value="recovery">Recovery Required</TabsTrigger>
            <TabsTrigger value="statistics">Statistics</TabsTrigger>
            <TabsTrigger value="reports">Reports</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="mt-6">
            <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Asset Register Listing</CardTitle>
                    <CardDescription>Manage employee asset assignments and tracking</CardDescription>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm">
                      <Search className="w-4 h-4 mr-2" />
                      Filter
                    </Button>
                    <Button variant="outline" size="sm">
                      <Download className="w-4 h-4 mr-2" />
                      Export
                    </Button>
                    <Button variant="outline" size="sm">
                      <RefreshCw className="w-4 h-4 mr-2" />
                      Refresh
                    </Button>
                    <Button className="bg-orange-600 hover:bg-orange-700">
                      <Plus className="w-4 h-4 mr-2" />
                      Issue Asset
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {/* Search Bar */}
                  <div className="flex items-center gap-4 mb-4">
                    <div className="relative flex-1">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <input
                        type="text"
                        placeholder="Search assets, employees, or asset ID..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      />
                    </div>
                  </div>

                  {/* Assets Table */}
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-gray-200">
                          <th className="text-left py-3 px-4 font-medium text-gray-600">Asset ID</th>
                          <th className="text-left py-3 px-4 font-medium text-gray-600">Asset Name</th>
                          <th className="text-left py-3 px-4 font-medium text-gray-600">Employee</th>
                          <th className="text-left py-3 px-4 font-medium text-gray-600">Issue Date</th>
                          <th className="text-left py-3 px-4 font-medium text-gray-600">Status</th>
                          <th className="text-left py-3 px-4 font-medium text-gray-600">Value</th>
                          <th className="text-left py-3 px-4 font-medium text-gray-600">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredAssets.map((asset) => (
                          <tr key={asset.id} className="border-b border-gray-100 hover:bg-gray-50">
                            <td className="py-3 px-4">
                              <span className="font-medium text-gray-900">{asset.id}</span>
                            </td>
                            <td className="py-3 px-4">
                              <div>
                                <div className="font-medium text-gray-900">{asset.name}</div>
                                <div className="text-sm text-gray-500">{asset.department}</div>
                              </div>
                            </td>
                            <td className="py-3 px-4">
                              <div>
                                <div className="font-medium text-gray-900">{asset.employee}</div>
                                <div className="text-sm text-gray-500">{asset.department}</div>
                              </div>
                            </td>
                            <td className="py-3 px-4 text-gray-600">{asset.issueDate}</td>
                            <td className="py-3 px-4">{getStatusBadge(asset.status)}</td>
                            <td className="py-3 px-4 text-gray-600">{asset.value}</td>
                            <td className="py-3 px-4">
                              <div className="flex items-center gap-2">
                                <Button variant="outline" size="sm">
                                  <Eye className="w-4 h-4" />
                                </Button>
                                {asset.status === 'Issued' && (
                                  <Button variant="outline" size="sm" className="text-green-600">
                                    <CheckCircle className="w-4 h-4" />
                                  </Button>
                                )}
                                {asset.status === 'Acknowledged' && (
                                  <Button variant="outline" size="sm" className="text-blue-600">
                                    <ArrowLeft className="w-4 h-4" />
                                  </Button>
                                )}
                                {asset.status === 'Overdue' && (
                                  <Button variant="outline" size="sm" className="text-red-600">
                                    <AlertTriangle className="w-4 h-4" />
                                  </Button>
                                )}
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Pagination */}
                  <div className="flex items-center justify-between mt-6">
                    <div className="text-sm text-gray-600">
                      Showing 1-5 of 234 records
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="sm" disabled>
                        Previous
                      </Button>
                      <Button variant="outline" size="sm" className="bg-orange-100 text-orange-600">
                        1
                      </Button>
                      <Button variant="outline" size="sm">2</Button>
                      <Button variant="outline" size="sm">3</Button>
                      <Button variant="outline" size="sm">4</Button>
                      <Button variant="outline" size="sm">5</Button>
                      <Button variant="outline" size="sm">
                        Next
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="recovery" className="mt-6">
            <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
              <CardHeader>
                <CardTitle className="text-red-600 flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5" />
                  Recovery Required Assets
                </CardTitle>
                <CardDescription>Assets that are overdue and require recovery action</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                  <div className="bg-red-50 p-4 rounded-lg">
                    <div className="text-2xl font-bold text-red-600">12</div>
                    <div className="text-sm text-gray-600">Overdue Assets</div>
                  </div>
                  <div className="bg-yellow-50 p-4 rounded-lg">
                    <div className="text-2xl font-bold text-yellow-600">8</div>
                    <div className="text-sm text-gray-600">Recovery Initiated</div>
                  </div>
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">3</div>
                    <div className="text-sm text-gray-600">In Progress</div>
                  </div>
                  <div className="bg-green-50 p-4 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">1</div>
                    <div className="text-sm text-gray-600">Completed</div>
                  </div>
                </div>

                <div className="space-y-4">
                  {assets.filter(asset => asset.status === 'Overdue').map((asset) => (
                    <div key={asset.id} className="border border-red-200 bg-red-50 p-4 rounded-lg">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-medium text-gray-900">{asset.name} ({asset.id})</div>
                          <div className="text-sm text-gray-600">{asset.employee} • {asset.department}</div>
                          <div className="text-sm text-red-600">Overdue: 15 days • Value: {asset.value}</div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button variant="outline" size="sm" className="text-red-600">
                            <AlertTriangle className="w-4 h-4 mr-2" />
                            Initiate Recovery
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="statistics" className="mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
                <CardHeader>
                  <CardTitle>Assignment Trends</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
                    <div className="text-center">
                      <TrendingUp className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                      <p className="text-gray-500">Assignment trends chart will be displayed here</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
                <CardHeader>
                  <CardTitle>Department Distribution</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
                    <div className="text-center">
                      <Users className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                      <p className="text-gray-500">Department distribution chart will be displayed here</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="reports" className="mt-6">
            <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
              <CardHeader>
                <CardTitle>Asset Register Reports</CardTitle>
                <CardDescription>Generate comprehensive reports for asset management</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <Button variant="outline" className="h-20 flex flex-col items-center justify-center">
                    <FileText className="w-6 h-6 mb-2" />
                    Assignment Report
                  </Button>
                  <Button variant="outline" className="h-20 flex flex-col items-center justify-center">
                    <Users className="w-6 h-6 mb-2" />
                    Employee Assets
                  </Button>
                  <Button variant="outline" className="h-20 flex flex-col items-center justify-center">
                    <TrendingUp className="w-6 h-6 mb-2" />
                    Utilization Report
                  </Button>
                  <Button variant="outline" className="h-20 flex flex-col items-center justify-center">
                    <AlertTriangle className="w-6 h-6 mb-2" />
                    Overdue Report
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  ArrowLeft,
  Save,
  Eye,
  Download,
  Settings,
  Plus,
  Trash2,
  Move,
  BarChart3,
  LineChart,
  PieChart,
  TrendingUp,
  DollarSign,
  Users,
  Building2,
  Calendar,
  Filter,
  Search
} from 'lucide-react'

export default function ReportBuilder() {
  const router = useRouter()
  const [reportName, setReportName] = useState('')
  const [reportType, setReportType] = useState('')
  const [dataSource, setDataSource] = useState('')
  const [reportPeriod, setReportPeriod] = useState('')
  const [layoutType, setLayoutType] = useState('')
  const [chartType, setChartType] = useState('')
  const [grouping, setGrouping] = useState('')
  const [sorting, setSorting] = useState('')

  const [selectedFields, setSelectedFields] = useState<string[]>([])
  const [availableFields, setAvailableFields] = useState([
    // Financial Fields
    { id: 'revenue', name: 'Revenue', category: 'Financial', icon: DollarSign },
    { id: 'expenses', name: 'Expenses', category: 'Financial', icon: DollarSign },
    { id: 'profit', name: 'Profit', category: 'Financial', icon: TrendingUp },
    { id: 'assets', name: 'Assets', category: 'Financial', icon: Building2 },
    { id: 'liabilities', name: 'Liabilities', category: 'Financial', icon: Building2 },
    { id: 'cash_flow', name: 'Cash Flow', category: 'Financial', icon: TrendingUp },
    { id: 'budget', name: 'Budget', category: 'Financial', icon: DollarSign },
    { id: 'variance', name: 'Variance', category: 'Financial', icon: TrendingUp },
    { id: 'roi', name: 'ROI', category: 'Financial', icon: TrendingUp },
    { id: 'margins', name: 'Margins', category: 'Financial', icon: TrendingUp },
    
    // Operational Fields
    { id: 'sales', name: 'Sales', category: 'Operational', icon: TrendingUp },
    { id: 'inventory', name: 'Inventory', category: 'Operational', icon: Building2 },
    { id: 'customers', name: 'Customers', category: 'Operational', icon: Users },
    { id: 'vendors', name: 'Vendors', category: 'Operational', icon: Users },
    { id: 'employees', name: 'Employees', category: 'Operational', icon: Users },
    { id: 'products', name: 'Products', category: 'Operational', icon: Building2 },
    { id: 'services', name: 'Services', category: 'Operational', icon: Building2 },
    { id: 'projects', name: 'Projects', category: 'Operational', icon: Building2 },
    { id: 'departments', name: 'Departments', category: 'Operational', icon: Building2 },
    { id: 'locations', name: 'Locations', category: 'Operational', icon: Building2 },
    
    // Analytical Fields
    { id: 'trends', name: 'Trends', category: 'Analytical', icon: TrendingUp },
    { id: 'comparisons', name: 'Comparisons', category: 'Analytical', icon: BarChart3 },
    { id: 'ratios', name: 'Ratios', category: 'Analytical', icon: PieChart },
    { id: 'kpis', name: 'KPIs', category: 'Analytical', icon: TrendingUp },
    { id: 'forecasts', name: 'Forecasts', category: 'Analytical', icon: LineChart },
    { id: 'growth_rates', name: 'Growth Rates', category: 'Analytical', icon: TrendingUp },
    { id: 'percentages', name: 'Percentages', category: 'Analytical', icon: PieChart },
    { id: 'averages', name: 'Averages', category: 'Analytical', icon: BarChart3 },
    { id: 'totals', name: 'Totals', category: 'Analytical', icon: BarChart3 },
    { id: 'counts', name: 'Counts', category: 'Analytical', icon: BarChart3 }
  ])

  const [fieldSearch, setFieldSearch] = useState('')
  const [fieldCategory, setFieldCategory] = useState('all')

  const handleFieldToggle = (fieldId: string) => {
    setSelectedFields(prev => 
      prev.includes(fieldId) 
        ? prev.filter(id => id !== fieldId)
        : [...prev, fieldId]
    )
  }

  const handlePreview = () => {
    alert('Report preview would open here!')
  }

  const handleSave = () => {
    if (!reportName || !reportType || !dataSource) {
      alert('Please fill in all required fields')
      return
    }
    alert('Report saved successfully!')
    router.push('/financial/management-reports')
  }

  const filteredFields = availableFields.filter(field => {
    const matchesSearch = field.name.toLowerCase().includes(fieldSearch.toLowerCase())
    const matchesCategory = fieldCategory === 'all' || field.category === fieldCategory
    return matchesSearch && matchesCategory
  })

  const selectedFieldObjects = availableFields.filter(field => selectedFields.includes(field.id))

  return (
    <div className="min-h-screen bg-white dark:bg-gradient-to-br dark:from-slate-900 dark:via-purple-900 dark:to-slate-900 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button 
              variant="outline"
              onClick={() => router.back()}
              className="border-gray-300 dark:border-white/20 text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-white/10"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
            <div>
              <h1 className="text-4xl font-bold text-gray-900 dark:text-white">📊 Custom Report Builder</h1>
              <p className="text-gray-600 dark:text-gray-300">Create custom reports with drag-and-drop interface</p>
            </div>
          </div>
          <div className="flex space-x-3">
            <Button 
              onClick={handlePreview}
              variant="outline"
              className="border-gray-300 dark:border-white/20 text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-white/10"
            >
              <Eye className="h-4 w-4 mr-2" />
              Preview
            </Button>
            <Button 
              onClick={handleSave}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              <Save className="h-4 w-4 mr-2" />
              Save Report
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Report Configuration */}
          <div className="lg:col-span-1 space-y-6">
            <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
              <CardHeader>
                <CardTitle className="text-gray-900 dark:text-white">Report Configuration</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-gray-900 dark:text-white text-sm font-medium mb-2 block">Report Name</label>
                  <input
                    placeholder="Enter report name"
                    value={reportName}
                    onChange={(e) => setReportName(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-white/30 rounded-md bg-white dark:bg-white/20 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="text-gray-900 dark:text-white text-sm font-medium mb-2 block">Report Type</label>
                  <select
                    value={reportType}
                    onChange={(e) => setReportType(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-white/30 rounded-md bg-white dark:bg-white/20 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Select type</option>
                    <option value="financial">Financial</option>
                    <option value="operational">Operational</option>
                    <option value="analytical">Analytical</option>
                    <option value="custom">Custom</option>
                  </select>
                </div>

                <div>
                  <label className="text-gray-900 dark:text-white text-sm font-medium mb-2 block">Data Source</label>
                  <select
                    value={dataSource}
                    onChange={(e) => setDataSource(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-white/30 rounded-md bg-white dark:bg-white/20 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Select data source</option>
                    <option value="general_ledger">General Ledger</option>
                    <option value="pl">P&L Statement</option>
                    <option value="balance_sheet">Balance Sheet</option>
                    <option value="custom">Custom</option>
                  </select>
                </div>

                <div>
                  <label className="text-gray-900 dark:text-white text-sm font-medium mb-2 block">Report Period</label>
                  <select
                    value={reportPeriod}
                    onChange={(e) => setReportPeriod(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-white/30 rounded-md bg-white dark:bg-white/20 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Select period</option>
                    <option value="monthly">Monthly</option>
                    <option value="quarterly">Quarterly</option>
                    <option value="yearly">Yearly</option>
                    <option value="custom">Custom Range</option>
                  </select>
                </div>
              </CardContent>
            </Card>

            {/* Report Layout */}
            <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
              <CardHeader>
                <CardTitle className="text-gray-900 dark:text-white">Report Layout</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-gray-900 dark:text-white text-sm font-medium mb-2 block">Layout Type</label>
                  <select
                    value={layoutType}
                    onChange={(e) => setLayoutType(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-white/30 rounded-md bg-white dark:bg-white/20 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Select layout</option>
                    <option value="table">Table</option>
                    <option value="chart">Chart</option>
                    <option value="summary">Summary</option>
                    <option value="detailed">Detailed</option>
                    <option value="custom">Custom</option>
                  </select>
                </div>

                <div>
                  <label className="text-gray-900 dark:text-white text-sm font-medium mb-2 block">Chart Type</label>
                  <select
                    value={chartType}
                    onChange={(e) => setChartType(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-white/30 rounded-md bg-white dark:bg-white/20 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Select chart</option>
                    <option value="bar">Bar</option>
                    <option value="line">Line</option>
                    <option value="pie">Pie</option>
                    <option value="area">Area</option>
                    <option value="scatter">Scatter</option>
                    <option value="custom">Custom</option>
                  </select>
                </div>

                <div>
                  <label className="text-gray-900 dark:text-white text-sm font-medium mb-2 block">Grouping</label>
                  <select
                    value={grouping}
                    onChange={(e) => setGrouping(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-white/30 rounded-md bg-white dark:bg-white/20 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Select grouping</option>
                    <option value="none">None</option>
                    <option value="category">Category</option>
                    <option value="department">Department</option>
                    <option value="period">Period</option>
                    <option value="custom">Custom</option>
                  </select>
                </div>

                <div>
                  <label className="text-gray-900 dark:text-white text-sm font-medium mb-2 block">Sorting</label>
                  <select
                    value={sorting}
                    onChange={(e) => setSorting(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-white/30 rounded-md bg-white dark:bg-white/20 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Select sorting</option>
                    <option value="none">None</option>
                    <option value="amount">Amount</option>
                    <option value="date">Date</option>
                    <option value="name">Name</option>
                    <option value="custom">Custom</option>
                  </select>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Data Fields */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
              <CardHeader>
                <CardTitle className="text-gray-900 dark:text-white">Data Fields</CardTitle>
                <CardDescription className="text-gray-600 dark:text-gray-300">
                  Select the fields you want to include in your report
                </CardDescription>
              </CardHeader>
              <CardContent>
                {/* Field Search and Filter */}
                <div className="flex flex-col md:flex-row gap-4 mb-6">
                  <div className="flex-1">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 dark:text-gray-300 h-4 w-4" />
                      <input
                        type="text"
                        placeholder="Search fields..."
                        value={fieldSearch}
                        onChange={(e) => setFieldSearch(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 bg-white dark:bg-white/20 border border-gray-300 dark:border-white/30 rounded-md text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Filter className="h-4 w-4 text-gray-500 dark:text-gray-300" />
                    <select
                      value={fieldCategory}
                      onChange={(e) => setFieldCategory(e.target.value)}
                      className="px-3 py-2 border border-gray-300 dark:border-white/30 rounded-md bg-white dark:bg-white/20 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="all">All Categories</option>
                      <option value="Financial">Financial</option>
                      <option value="Operational">Operational</option>
                      <option value="Analytical">Analytical</option>
                    </select>
                  </div>
                </div>

                {/* Available Fields */}
                <div className="space-y-4">
                  {['Financial', 'Operational', 'Analytical'].map(category => {
                    const categoryFields = filteredFields.filter(field => field.category === category)
                    if (categoryFields.length === 0) return null

                    return (
                      <div key={category}>
                        <h4 className="text-gray-900 dark:text-white font-semibold mb-3">{category} Fields:</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                          {categoryFields.map(field => {
                            const Icon = field.icon
                            const isSelected = selectedFields.includes(field.id)
                            
                            return (
                              <div
                                key={field.id}
                                onClick={() => handleFieldToggle(field.id)}
                                className={`flex items-center space-x-3 p-3 rounded-lg border cursor-pointer transition-all ${
                                  isSelected 
                                    ? 'bg-blue-500/20 border-blue-400/50 text-blue-300' 
                                    : 'bg-gray-50 dark:bg-white/5 border-gray-200 dark:border-white/10 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-white/10'
                                }`}
                              >
                                <input
                                  type="checkbox"
                                  checked={isSelected}
                                  onChange={() => handleFieldToggle(field.id)}
                                  className="w-4 h-4 text-blue-600 bg-white/20 border-white/30 rounded focus:ring-blue-500"
                                />
                                <Icon className="h-4 w-4" />
                                <span className="text-sm">{field.name}</span>
                              </div>
                            )
                          })}
                        </div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Selected Fields */}
            {selectedFieldObjects.length > 0 && (
              <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
                <CardHeader>
                  <CardTitle className="text-gray-900 dark:text-white">Selected Fields</CardTitle>
                  <CardDescription className="text-gray-600 dark:text-gray-300">
                    {selectedFieldObjects.length} field(s) selected
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {selectedFieldObjects.map(field => {
                      const Icon = field.icon
                      return (
                        <Badge 
                          key={field.id}
                          variant="secondary" 
                          className="bg-blue-500/20 text-blue-300 border-blue-400/30 flex items-center space-x-2 px-3 py-1"
                        >
                          <Icon className="h-3 w-3" />
                          <span>{field.name}</span>
                          <button
                            onClick={() => handleFieldToggle(field.id)}
                            className="ml-1 hover:text-red-400"
                          >
                            <Trash2 className="h-3 w-3" />
                          </button>
                        </Badge>
                      )
                    })}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Preview Button */}
            <div className="flex justify-center">
              <Button 
                onClick={handlePreview}
                className="bg-green-600 hover:bg-green-700 text-white px-8 py-3"
                size="lg"
              >
                <Eye className="h-5 w-5 mr-2" />
                Preview Report
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

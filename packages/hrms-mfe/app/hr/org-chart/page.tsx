'use client'

import { useState, useEffect, useRef, type ReactElement } from 'react'
import Layout from '@/components/layout/Layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { safeFetch, getErrorMessage } from '@/lib/api-utils'
import { HRMS_ENDPOINTS } from '@/lib/api-config'
import { HierarchyService, OrganizationCacheService } from '@etelios/shared/services/organization'
import type { Department, Employee, OrgNode } from '@etelios/shared/services/organization'
import { 
  Users, 
  Search, 
  ZoomIn, 
  ZoomOut, 
  Maximize2, 
  Minimize2,
  RefreshCw,
  Download,
  Filter,
  User,
  Building,
  Mail,
  Phone,
  MapPin,
  Loader2,
  AlertCircle,
  Building2
} from 'lucide-react'

export default function OrganizationChartPage() {
  const [employees, setEmployees] = useState<Employee[]>([])
  const [departments, setDepartments] = useState<Department[]>([])
  const [orgTree, setOrgTree] = useState<OrgNode[]>([])
  const [viewMode, setViewMode] = useState<'employees' | 'departments' | 'combined'>('combined')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedDepartment, setSelectedDepartment] = useState('All')
  const [zoomLevel, setZoomLevel] = useState(1)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [selectedEmployee, setSelectedEmployee] = useState<OrgNode | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const chartCardRef = useRef<HTMLDivElement>(null)

  // Fetch employees from API
  useEffect(() => {
    fetchEmployees()
  }, [])

  // Build hierarchy tree when employees data changes
  useEffect(() => {
    if (employees.length > 0) {
      buildHierarchy()
    }
  }, [employees])

  const fetchEmployees = async () => {
    try {
      setLoading(true)
      setError(null)
      
      // Try org chart endpoint first, fallback to employees endpoint
      // Optimized: Use pagination - fetch first 200 employees for org chart
      // For org chart, we can implement lazy loading or search if more needed
      let response = await safeFetch<Employee[]>(HRMS_ENDPOINTS.orgChart || '/api/hr/employees?limit=200&page=1')
      
      if (!response.success) {
        // Fallback to employees API with pagination
        response = await safeFetch<Employee[]>(HRMS_ENDPOINTS.employees + '?limit=200&page=1')
      }

      if (response.success && response.data) {
        // If data is wrapped in pagination, extract it
        const employeeList = Array.isArray(response.data) 
          ? response.data 
          : (response.data as any)?.data || []
        
        const activeEmployees = employeeList.filter((emp: Employee) => emp.status === 'ACTIVE')
        setEmployees(activeEmployees)
        if (activeEmployees.length === 0) {
          setError('No active employees found.')
        }
      } else {
        // No mock data - show error
        setEmployees([])
        setError(response.error || 'Failed to fetch employee data. Please try again later.')
        console.error('Failed to fetch employees for org chart:', response.error)
      }
    } catch (err) {
      console.error('Error fetching employees:', err)
      // No mock data - show error
      setEmployees([])
      setError(getErrorMessage(err) || 'Failed to load employee data. Please try again later.')
    } finally {
      setLoading(false)
    }
  }

  const buildHierarchy = () => {
    const employeeMap = new Map<string, OrgNode>()
    const roots: OrgNode[] = []

    // First pass: create nodes for all employees
    employees.forEach(emp => {
      employeeMap.set(emp.id, {
        ...emp,
        type: 'employee' as const,
        children: [] as OrgNode[],
        level: 0,
        directReports: 0
      } as OrgNode)
    })

    // Second pass: build parent-child relationships
    employees.forEach(emp => {
      const node = employeeMap.get(emp.id)
      if (!node) return

      // Find parent by reportingManager or reportingManagerId
      let parent: OrgNode | undefined
      
      if (emp.reportingManagerId) {
        parent = Array.from(employeeMap.values()).find(
          e => e.id === emp.reportingManagerId || e.employee?.employeeId === emp.reportingManagerId
        )
      }
      
      if (!parent && (emp.reportingManagerName || emp.reportingManager)) {
        const rmLabel =
          emp.reportingManagerName ||
          emp.reportingManager?.name ||
          emp.reportingManager?.fullName ||
          ''
        if (rmLabel) {
          parent = Array.from(employeeMap.values()).find(
            e => e.name === rmLabel || e.employee?.fullName === rmLabel || e.employee?.name === rmLabel
          )
        }
      }

      if (parent) {
        parent.children.push(node)
        parent.directReports = (parent.directReports ?? 0) + 1
        node.level = parent.level + 1
      } else {
        // No manager found, this is a root node
        roots.push(node)
      }
    })

    // Sort children by name
    const sortChildren = (node: OrgNode) => {
      node.children.sort((a, b) => a.name.localeCompare(b.name))
      node.children.forEach(sortChildren)
    }
    
    roots.forEach(sortChildren)
    setOrgTree(roots)
  }

  const filteredTree = orgTree.filter(node => {
    const nodeName = node.employee?.name || node.department?.name || node.name || ''
    const nodeDesignation = node.employee?.designation || ''
    const nodeDepartment = node.employee?.department?.name || node.department?.name || node.employee?.departmentId || ''
    
    const matchesSearch = !searchTerm || 
      nodeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      nodeDesignation.toLowerCase().includes(searchTerm.toLowerCase()) ||
      nodeDepartment.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesDepartment = selectedDepartment === 'All' || 
      nodeDepartment === selectedDepartment ||
      (node.department && node.department.name === selectedDepartment)
    
    return matchesSearch && matchesDepartment
  })

  const getDepartments = () => {
    const deptNames = departments.map(dept => dept.name)
    const empDepts = employees.map(emp => emp.department?.name || emp.departmentId || '').filter(Boolean)
    const allDepts = [...new Set([...deptNames, ...empDepts])].sort()
    return ['All', ...allDepts]
  }

  const handleZoomIn = () => {
    setZoomLevel(prev => Math.min(prev + 0.1, 2))
  }

  const handleZoomOut = () => {
    setZoomLevel(prev => Math.max(prev - 0.1, 0.5))
  }

  const handleResetZoom = () => {
    setZoomLevel(1)
  }

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await chartCardRef.current?.requestFullscreen()
        setIsFullscreen(true)
      } else {
        await document.exitFullscreen()
        setIsFullscreen(false)
      }
    } catch (err) {
      console.error('Error toggling fullscreen:', err)
    }
  }

  // Listen for fullscreen changes
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement)
    }
    
    document.addEventListener('fullscreenchange', handleFullscreenChange)
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange)
    }
  }, [])

  const handleDownload = () => {
    // Export org chart as JSON
    const dataStr = JSON.stringify(orgTree, null, 2)
    const dataBlob = new Blob([dataStr], { type: 'application/json' })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'org-chart.json'
    link.click()
    URL.revokeObjectURL(url)
  }

  const renderNode = (node: OrgNode): ReactElement => {
    const hasChildren = node.children.length > 0
    const isSelected = selectedEmployee?.id === node.id
    const isDepartment = node.type === 'department'
    const isEmployee = node.type === 'employee'

    const nodeName = node.employee?.name || node.department?.name || node.name || ''
    const nodeDesignation = node.employee?.designation || ''
    const nodeDepartment = node.employee?.department?.name || node.department?.name || ''
    const nodeEmail = node.employee?.email || ''
    const nodePhone = node.employee?.phone || ''

    return (
      <div key={node.id} className="flex flex-col items-center">
        {/* Node Card */}
        <div
          className={`relative group cursor-pointer transition-all duration-200 ${
            isSelected ? 'scale-105' : 'hover:scale-105'
          }`}
          onClick={() => setSelectedEmployee(node)}
        >
          <Card className={`
            w-44 sm:w-52 md:w-60 lg:w-64 xl:w-72 
            border-2 transition-all duration-200
            ${isSelected 
              ? isDepartment
                ? 'border-blue-500 dark:border-blue-400 shadow-lg'
                : 'border-orange-500 dark:border-orange-400 shadow-lg'
              : isDepartment
                ? 'border-blue-200 dark:border-blue-700 hover:border-blue-300 dark:hover:border-blue-600'
                : 'border-gray-200 dark:border-gray-700 hover:border-orange-300 dark:hover:border-orange-600'
            }
            bg-white dark:bg-gray-800
            shadow-md hover:shadow-lg
          `}>
            <CardContent className="p-4">
              {/* Avatar/Icon */}
              <div className="flex items-center justify-center mb-3">
                <div className={`
                  w-16 h-16 rounded-full flex items-center justify-center text-xl font-bold
                  ${isSelected 
                    ? isDepartment
                      ? 'bg-blue-500 text-white'
                      : 'bg-orange-500 text-white'
                    : isDepartment
                      ? 'bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300'
                      : 'bg-orange-100 dark:bg-orange-900 text-orange-600 dark:text-orange-300'
                  }
                `}>
                  {isDepartment ? (
                    <Building2 className="w-8 h-8" />
                  ) : (
                    nodeName.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()
                  )}
                </div>
              </div>

              {/* Name */}
              <h3 className={`
                font-semibold text-center mb-1 text-sm sm:text-base
                text-gray-900 dark:text-white
                line-clamp-2
              `}>
                {nodeName}
              </h3>

              {/* Designation (for employees) or Code (for departments) */}
              {isEmployee && nodeDesignation && (
                <p className={`
                  text-xs sm:text-sm text-center mb-2
                  text-gray-600 dark:text-gray-300
                  line-clamp-2
                `}>
                  {nodeDesignation}
                </p>
              )}

              {isDepartment && node.department?.code && (
                <p className={`
                  text-xs sm:text-sm text-center mb-2
                  text-gray-600 dark:text-gray-300
                `}>
                  Code: {node.department.code}
                </p>
              )}

              {/* Department Badge (for employees) or Manager (for departments) */}
              {isEmployee && nodeDepartment && (
                <div className="flex items-center justify-center mb-2">
                  <Badge 
                    variant="outline"
                    className="text-xs bg-gray-50 dark:bg-gray-700 text-gray-700 dark:text-gray-300"
                  >
                    <Building className="w-3 h-3 mr-1" />
                    {nodeDepartment}
                  </Badge>
                </div>
              )}

              {isDepartment && node.department?.manager && (
                <div className="flex items-center justify-center mb-2">
                  <Badge 
                    variant="outline"
                    className="text-xs bg-blue-50 dark:bg-blue-900 text-blue-700 dark:text-blue-300"
                  >
                    <User className="w-3 h-3 mr-1" />
                    {node.department.manager.name}
                  </Badge>
                </div>
              )}

              {/* Direct Reports/Employees Count */}
              {hasChildren && (
                <div className="text-center text-xs text-gray-500 dark:text-gray-400">
                  <Users className="w-4 h-4 inline mr-1" />
                  {node.directReports || 0} {isDepartment ? 'employees' : node.directReports === 1 ? 'report' : 'reports'}
                </div>
              )}

              {/* Contact Info (on hover/select) - for employees only */}
              {isEmployee && (isSelected || selectedEmployee?.id === node.id) && (
                <div className="mt-3 pt-3 border-t border-gray-200 dark:border-gray-700 space-y-1">
                  {nodeEmail && (
                    <div className="flex items-center text-xs text-gray-600 dark:text-gray-400">
                      <Mail className="w-3 h-3 mr-1" />
                      <span className="truncate">{nodeEmail}</span>
                    </div>
                  )}
                  {nodePhone && (
                    <div className="flex items-center text-xs text-gray-600 dark:text-gray-400">
                      <Phone className="w-3 h-3 mr-1" />
                      <span>{nodePhone}</span>
                    </div>
                  )}
                  {(node.employee?.workLocation?.storeName || node.employee?.workLocation?.city) && (
                    <div className="flex items-center text-xs text-gray-600 dark:text-gray-400">
                      <MapPin className="w-3 h-3 mr-1" />
                      <span className="truncate">
                        {node.employee?.workLocation?.storeName || node.employee?.workLocation?.city}
                      </span>
                    </div>
                  )}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Connection Line */}
          {hasChildren && (
            <div className="w-px h-6 bg-gray-300 dark:bg-gray-600 mx-auto mt-2" />
          )}
        </div>

        {/* Children */}
        {hasChildren && (
          <div className="mt-6 relative">
            {/* Horizontal Line above children */}
            {node.children.filter(child => {
              const childName = child.employee?.name || child.department?.name || child.name || ''
              const childDesignation = child.employee?.designation || ''
              const childDepartment = child.employee?.department?.name || child.department?.name || ''
              const matchesSearch =
                !searchTerm ||
                childName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                childDesignation.toLowerCase().includes(searchTerm.toLowerCase()) ||
                childDepartment.toLowerCase().includes(searchTerm.toLowerCase())
              const matchesDepartment =
                selectedDepartment === 'All' || childDepartment === selectedDepartment
              return matchesSearch && matchesDepartment
            }).length > 1 && (
              <div className="absolute top-0 left-0 right-0 h-px bg-gray-300 dark:bg-gray-600" 
                   style={{ 
                     left: '50%', 
                     right: '50%', 
                     transform: 'translateX(-50%)',
                     width: 'min(100%, 600px)'
                   }} 
              />
            )}
            <div className="mt-6 flex flex-wrap justify-center gap-2 sm:gap-4 md:gap-6">
              {node.children
                .filter(child => {
                  const childName = child.employee?.name || child.department?.name || child.name || ''
                  const childDesignation = child.employee?.designation || ''
                  const childDepartment = child.employee?.department?.name || child.department?.name || ''
                  
                  const matchesSearch = !searchTerm || 
                    childName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    childDesignation.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    childDepartment.toLowerCase().includes(searchTerm.toLowerCase())
                  const matchesDepartment = selectedDepartment === 'All' || 
                    childDepartment === selectedDepartment ||
                    (child.department && child.department.name === selectedDepartment)
                  return matchesSearch && matchesDepartment
                })
                .map(child => (
                  <div key={child.id} className="flex flex-col items-center">
                    {renderNode(child)}
                  </div>
                ))}
            </div>
          </div>
        )}
      </div>
    )
  }

  return (
    <Layout>
      <div className="space-y-6 pb-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-black dark:text-white">
              Organization Chart
            </h1>
            <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mt-1">
              Visual representation of your organization hierarchy
            </p>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap items-center gap-2 justify-start sm:justify-end">
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                OrganizationCacheService.invalidateAll()
                fetchEmployees()
              }}
              disabled={loading}
              className="border-gray-300 dark:border-gray-600 min-w-[100px]"
            >
              <RefreshCw className={`w-4 h-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handleDownload}
              className="border-gray-300 dark:border-gray-600 min-w-[100px]"
            >
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="bg-white dark:bg-gray-800">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Total Employees</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                    {employees.length}
                  </p>
                </div>
                <Users className="w-8 h-8 text-orange-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-gray-800">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Top Level</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                    {orgTree.length}
                  </p>
                </div>
                <User className="w-8 h-8 text-orange-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-gray-800">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Departments</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                    {departments.length}
                  </p>
                </div>
                <Building className="w-8 h-8 text-orange-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-gray-800">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Active</p>
                  <p className="text-2xl font-bold text-green-600 dark:text-green-400 mt-1">
                    {employees.filter(e => e.status === 'ACTIVE').length}
                  </p>
                </div>
                <Users className="w-8 h-8 text-green-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card className="bg-white dark:bg-gray-800">
          <CardHeader>
            <CardTitle className="text-lg text-gray-900 dark:text-white flex items-center">
              <Filter className="w-5 h-5 mr-2" />
              Filters
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <Input
                    placeholder="Search by name, designation, or department..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white"
                  />
                </div>
              </div>
              <div className="w-full sm:w-48">
                <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
                  <SelectTrigger className="bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white">
                    <SelectValue placeholder="Department" />
                  </SelectTrigger>
                  <SelectContent>
                    {getDepartments().map(dept => (
                      <SelectItem key={dept} value={dept}>{dept}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* View Mode Tabs */}
        <Card className="bg-white dark:bg-gray-800">
          <CardContent className="p-3 sm:p-4">
            <Tabs
              value={viewMode}
              onValueChange={(value) => {
                setViewMode(value as 'employees' | 'departments' | 'combined')
              }}
            >
              <TabsList className="grid w-full grid-cols-1 sm:grid-cols-3 gap-2 h-auto bg-gray-100 dark:bg-gray-700 p-1">
                <TabsTrigger 
                  value="employees"
                  className="text-xs sm:text-sm py-2 data-[state=active]:bg-white dark:data-[state=active]:bg-gray-600"
                >
                  <span className="hidden sm:inline">Employee Hierarchy</span>
                  <span className="sm:hidden">Employees</span>
                </TabsTrigger>
                <TabsTrigger 
                  value="departments"
                  className="text-xs sm:text-sm py-2 data-[state=active]:bg-white dark:data-[state=active]:bg-gray-600"
                >
                  <span className="hidden sm:inline">Department Structure</span>
                  <span className="sm:hidden">Departments</span>
                </TabsTrigger>
                <TabsTrigger 
                  value="combined"
                  className="text-xs sm:text-sm py-2 data-[state=active]:bg-white dark:data-[state=active]:bg-gray-600"
                >
                  Combined View
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </CardContent>
        </Card>

        {/* Org Chart Visualization */}
        <div ref={chartCardRef}>
          <Card className="bg-white dark:bg-gray-800">
          <CardHeader className="space-y-4">
            <CardTitle className="text-base sm:text-lg text-gray-900 dark:text-white">
              Organization Hierarchy - {viewMode === 'employees' ? 'Employee View' : viewMode === 'departments' ? 'Department View' : 'Combined View'}
            </CardTitle>
            
            {/* Zoom Controls - Responsive Grid */}
            <div className="flex flex-wrap items-center gap-2">
              {/* Zoom In/Out Group */}
              <div className="flex items-center gap-1 bg-gray-50 dark:bg-gray-700 rounded-lg p-1">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleZoomOut}
                  disabled={zoomLevel <= 0.5}
                  className="h-8 w-8 p-0"
                  title="Zoom Out"
                >
                  <ZoomOut className="w-4 h-4" />
                </Button>
                <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 px-2 min-w-[50px] text-center font-medium">
                  {Math.round(zoomLevel * 100)}%
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleZoomIn}
                  disabled={zoomLevel >= 2}
                  className="h-8 w-8 p-0"
                  title="Zoom In"
                >
                  <ZoomIn className="w-4 h-4" />
                </Button>
              </div>

              {/* Reset Button */}
              <Button
                variant="outline"
                size="sm"
                onClick={handleResetZoom}
                className="border-gray-300 dark:border-gray-600 h-8"
              >
                <span className="text-xs sm:text-sm">Reset</span>
              </Button>

              {/* Fullscreen Button */}
              <Button
                variant="outline"
                size="sm"
                onClick={toggleFullscreen}
                className="border-gray-300 dark:border-gray-600 h-8 w-8 sm:w-auto p-0 sm:px-3"
                title={isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
              >
                {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
                <span className="hidden sm:inline ml-2 text-xs sm:text-sm">
                  {isFullscreen ? 'Exit' : 'Full'}
                </span>
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="flex flex-col items-center justify-center py-20">
                <Loader2 className="w-8 h-8 animate-spin text-orange-500 mb-4" />
                <p className="text-gray-600 dark:text-gray-400">Loading organization chart...</p>
              </div>
            ) : error ? (
              <div className="flex flex-col items-center justify-center py-20">
                <AlertCircle className="w-8 h-8 text-red-500 mb-4" />
                <p className="text-gray-900 dark:text-white mb-2">Error loading data</p>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">{error}</p>
                <Button onClick={fetchEmployees} variant="outline">
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Try Again
                </Button>
              </div>
            ) : filteredTree.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20">
                <Users className="w-8 h-8 text-gray-400 mb-4" />
                <p className="text-gray-600 dark:text-gray-400">No employees found matching your filters</p>
              </div>
            ) : (
              <div
                ref={containerRef}
                className="overflow-auto p-4 sm:p-6 md:p-8"
                style={{
                  transform: `scale(${zoomLevel})`,
                  transformOrigin: 'top center',
                  maxHeight: isFullscreen ? '100vh' : 'calc(100vh - 400px)'
                }}
              >
                <div className="flex flex-col items-center min-w-full">
                  {filteredTree.map(root => renderNode(root))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>
        </div>
      </div>
    </Layout>
  )
}

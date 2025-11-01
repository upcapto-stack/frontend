'use client'

import { useState } from 'react'
import AdminLayout from '../../../components/layout/AdminLayout'
import DataGrid from '../../../components/shared/DataGrid'
import Timeline from '../../../components/shared/Timeline'
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card'
import { Button } from '../../../components/ui/button'
import { Badge } from '../../../components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../../components/ui/tabs'
import { Microscope, Plus, Download, Clock, CheckCircle, XCircle, AlertTriangle, Package, Truck, Eye, Edit, X, Info, Check, X as XIcon, Eye as EyeIcon, Edit as EditIcon, Plus as PlusIcon, Download as DownloadIcon, Package as PackageIcon, Clock as ClockIcon, Info as InfoIcon, XCircle as XCircleIcon, Check as CheckIcon } from 'lucide-react'

export default function LIMSIntegrationPage() {
  const [activeTab, setActiveTab] = useState('all')

  const stats = {
    totalOrders: 234,
    inProduction: 89,
    qualityCheck: 34,
    readyForDispatch: 67,
    dispatched: 44,
    avgTurnaround: 3.2,
    qualityPassRate: 97.5
  }

  const labOrders = [
    {
      id: 'LAB-2024-001',
      orderNumber: 'ORD-001234',
      customer: 'Rajesh Kumar',
      lensType: 'Progressive',
      material: 'High-Index 1.67',
      coating: 'Blue Light + AR',
      rxLeft: { sph: -2.50, cyl: -1.50, axis: 90 },
      rxRight: { sph: -2.25, cyl: -1.25, axis: 85 },
      status: 'in_production',
      priority: 'normal',
      receivedDate: '2024-10-10',
      expectedDate: '2024-10-13',
      assignedTo: 'Lab Station 3'
    },
    {
      id: 'LAB-2024-002',
      orderNumber: 'ORD-001235',
      customer: 'Priya Sharma',
      lensType: 'Single Vision',
      material: 'Polycarbonate',
      coating: 'UV Protection',
      rxLeft: { sph: -1.50, cyl: 0, axis: 0 },
      rxRight: { sph: -1.75, cyl: 0, axis: 0 },
      status: 'quality_check',
      priority: 'high',
      receivedDate: '2024-10-09',
      expectedDate: '2024-10-11',
      assignedTo: 'Quality Station 1'
    },
    {
      id: 'LAB-2024-003',
      orderNumber: 'ORD-001236',
      customer: 'Amit Patel',
      lensType: 'Bifocal',
      material: 'Trivex',
      coating: 'Anti-Fog + Scratch Resistant',
      rxLeft: { sph: +1.50, cyl: -0.75, axis: 180 },
      rxRight: { sph: +1.75, cyl: -0.50, axis: 175 },
      status: 'ready_dispatch',
      priority: 'normal',
      receivedDate: '2024-10-08',
      expectedDate: '2024-10-10',
      completedDate: '2024-10-10',
      assignedTo: 'Packaging Station'
    }
  ]

  const getStatusBadge = (status: string) => {
    const styles = {
      in_production: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
      quality_check: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
      ready_dispatch: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
      dispatched: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
      failed_qc: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
    }
    const labels = {
      in_production: 'In Production',
      quality_check: 'Quality Check',
      ready_dispatch: 'Ready for Dispatch',
      dispatched: 'Dispatched',
      failed_qc: 'Failed QC'
    }
    return <Badge className={styles[status as keyof typeof styles]}>{labels[status as keyof typeof labels]}</Badge>
  }

  const getPriorityBadge = (priority: string) => {
    return priority === 'high' 
      ? <Badge className="bg-red-100 text-red-700">High Priority</Badge>
      : <Badge variant="outline">Normal</Badge>
  }

  const columns = [
    {
      key: 'id',
      header: 'Lab Order',
      sortable: true,
      render: (value: string, row: any) => (
        <div>
          <div className="font-semibold text-white">{value}</div>
          <div className="text-sm text-gray-200">{row.orderNumber}</div>
        </div>
      )
    },
    {
      key: 'customer',
      header: 'Customer',
      sortable: true,
      render: (value: string, row: any) => (
        <div>
          <div className="font-semibold text-white">{value}</div>
          <div className="text-sm text-gray-200">{row.lensType}</div>
        </div>
      )
    },
    {
      key: 'material',
      header: 'Specification',
      sortable: true,
      render: (value: string, row: any) => (
        <div>
          <Badge variant="outline" className="mb-1">{value}</Badge>
          <div className="text-xs text-gray-200">{row.coating}</div>
        </div>
      )
    },
    {
      key: 'receivedDate',
      header: 'Received',
      sortable: true,
      render: (value: string) => (
        <div className="text-sm text-gray-200">{value}</div>
      )
    },
    {
      key: 'expectedDate',
      header: 'Expected',
      sortable: true,
      render: (value: string) => (
        <div className="text-sm font-semibold text-white">{value}</div>
      )
    },
    {
      key: 'assignedTo',
      header: 'Station',
      sortable: true,
      render: (value: string) => (
        <Badge variant="outline">{value}</Badge>
      )
    },
    {
      key: 'priority',
      header: 'Priority',
      sortable: true,
      render: (value: string) => getPriorityBadge(value)
    },
    {
      key: 'status',
      header: 'Status',
      sortable: true,
      render: (value: string) => getStatusBadge(value)
    }
  ]

  const timelineEvents = [
    {
      id: '1',
      type: 'success' as const,
      title: 'Order received in lab',
      description: 'LAB-2024-001 assigned to Station 3',
      timestamp: '2024-10-10 09:00 AM',
      user: 'System',
      icon: 'package' as const
    },
    {
      id: '2',
      type: 'info' as const,
      title: 'Production started',
      description: 'Lens cutting and edging in progress',
      timestamp: '2024-10-10 10:30 AM',
      user: 'Technician A',
      icon: 'clock' as const
    },
    {
      id: '3',
      type: 'success' as const,
      title: 'Coating applied',
      description: 'Blue light + AR coating completed',
      timestamp: '2024-10-10 02:15 PM',
      user: 'Technician B',
      icon: 'check' as const
    },
    {
      id: '4',
      type: 'info' as const,
      title: 'Quality check in progress',
      description: 'Final inspection and measurements',
      timestamp: '2024-10-11 11:00 AM',
      user: 'QC Inspector',
      icon: 'clock' as const
    }
  ]

  return (
    <AdminLayout>
      <div className="p-6 bg-gradient-to-br from-blue-50/30 to-purple-50/30 dark:from-blue-900/10 dark:to-purple-900/10 min-h-screen">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4">
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent flex items-center">
                <Microscope className="w-8 h-8 mr-3 text-blue-400" />
                Lab Information Management System
              </h1>
              <p className="text-gray-200 mt-2 text-lg">
                Track lens production, quality control, and lab operations
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              'use client'

import { useState } from 'react'
import AdminLayout from '../../../components/layout/AdminLayout'
import DataGrid from '../../../components/shared/DataGrid'
import Timeline from '../../../components/shared/Timeline'
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card'
import { Button } from '../../../components/ui/button'
import { Badge } from '../../../components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../../components/ui/tabs'
import { Microscope, Plus, Download, Clock, CheckCircle, XCircle, AlertTriangle, Package, Truck, Eye, Edit, X, Info, Check, X as XIcon, Eye as EyeIcon, Edit as EditIcon, Plus as PlusIcon, Download as DownloadIcon, Package as PackageIcon, Clock as ClockIcon, Info as InfoIcon, XCircle as XCircleIcon, Check as CheckIcon } from 'lucide-react'

export default function LIMSIntegrationPage() {
  const [activeTab, setActiveTab] = useState('all')

  const stats = {
    totalOrders: 234,
    inProduction: 89,
    qualityCheck: 34,
    readyForDispatch: 67,
    dispatched: 44,
    avgTurnaround: 3.2,
    qualityPassRate: 97.5
  }

  const labOrders = [
    {
      id: 'LAB-2024-001',
      orderNumber: 'ORD-001234',
      customer: 'Rajesh Kumar',
      lensType: 'Progressive',
      material: 'High-Index 1.67',
      coating: 'Blue Light + AR',
      rxLeft: { sph: -2.50, cyl: -1.50, axis: 90 },
      rxRight: { sph: -2.25, cyl: -1.25, axis: 85 },
      status: 'in_production',
      priority: 'normal',
      receivedDate: '2024-10-10',
      expectedDate: '2024-10-13',
      assignedTo: 'Lab Station 3'
    },
    {
      id: 'LAB-2024-002',
      orderNumber: 'ORD-001235',
      customer: 'Priya Sharma',
      lensType: 'Single Vision',
      material: 'Polycarbonate',
      coating: 'UV Protection',
      rxLeft: { sph: -1.50, cyl: 0, axis: 0 },
      rxRight: { sph: -1.75, cyl: 0, axis: 0 },
      status: 'quality_check',
      priority: 'high',
      receivedDate: '2024-10-09',
      expectedDate: '2024-10-11',
      assignedTo: 'Quality Station 1'
    },
    {
      id: 'LAB-2024-003',
      orderNumber: 'ORD-001236',
      customer: 'Amit Patel',
      lensType: 'Bifocal',
      material: 'Trivex',
      coating: 'Anti-Fog + Scratch Resistant',
      rxLeft: { sph: +1.50, cyl: -0.75, axis: 180 },
      rxRight: { sph: +1.75, cyl: -0.50, axis: 175 },
      status: 'ready_dispatch',
      priority: 'normal',
      receivedDate: '2024-10-08',
      expectedDate: '2024-10-10',
      completedDate: '2024-10-10',
      assignedTo: 'Packaging Station'
    }
  ]

  const getStatusBadge = (status: string) => {
    const styles = {
      in_production: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
      quality_check: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
      ready_dispatch: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
      dispatched: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
      failed_qc: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
    }
    const labels = {
      in_production: 'In Production',
      quality_check: 'Quality Check',
      ready_dispatch: 'Ready for Dispatch',
      dispatched: 'Dispatched',
      failed_qc: 'Failed QC'
    }
    return <Badge className={styles[status as keyof typeof styles]}>{labels[status as keyof typeof labels]}</Badge>
  }

  const getPriorityBadge = (priority: string) => {
    return priority === 'high' 
      ? <Badge className="bg-red-100 text-red-700">High Priority</Badge>
      : <Badge variant="outline">Normal</Badge>
  }

  const columns = [
    {
      key: 'id',
      header: 'Lab Order',
      sortable: true,
      render: (value: string, row: any) => (
        <div>
          <div className="font-semibold text-white">{value}</div>
          <div className="text-sm text-gray-200">{row.orderNumber}</div>
        </div>
      )
    },
    {
      key: 'customer',
      header: 'Customer',
      sortable: true,
      render: (value: string, row: any) => (
        <div>
          <div className="font-semibold text-white">{value}</div>
          <div className="text-sm text-gray-200">{row.lensType}</div>
        </div>
      )
    },
    {
      key: 'material',
      header: 'Specification',
      sortable: true,
      render: (value: string, row: any) => (
        <div>
          <Badge variant="outline" className="mb-1">{value}</Badge>
          <div className="text-xs text-gray-200">{row.coating}</div>
        </div>
      )
    },
    {
      key: 'receivedDate',
      header: 'Received',
      sortable: true,
      render: (value: string) => (
        <div className="text-sm text-gray-200">{value}</div>
      )
    },
    {
      key: 'expectedDate',
      header: 'Expected',
      sortable: true,
      render: (value: string) => (
        <div className="text-sm font-semibold text-white">{value}</div>
      )
    },
    {
      key: 'assignedTo',
      header: 'Station',
      sortable: true,
      render: (value: string) => (
        <Badge variant="outline">{value}</Badge>
      )
    },
    {
      key: 'priority',
      header: 'Priority',
      sortable: true,
      render: (value: string) => getPriorityBadge(value)
    },
    {
      key: 'status',
      header: 'Status',
      sortable: true,
      render: (value: string) => getStatusBadge(value)
    }
  ]

  const timelineEvents = [
    {
      id: '1',
      type: 'success' as const,
      title: 'Order received in lab',
      description: 'LAB-2024-001 assigned to Station 3',
      timestamp: '2024-10-10 09:00 AM',
      user: 'System',
      icon: 'package' as const
    },
    {
      id: '2',
      type: 'info' as const,
      title: 'Production started',
      description: 'Lens cutting and edging in progress',
      timestamp: '2024-10-10 10:30 AM',
      user: 'Technician A',
      icon: 'clock' as const
    },
    {
      id: '3',
      type: 'success' as const,
      title: 'Coating applied',
      description: 'Blue light + AR coating completed',
      timestamp: '2024-10-10 02:15 PM',
      user: 'Technician B',
      icon: 'check' as const
    },
    {
      id: '4',
      type: 'info' as const,
      title: 'Quality check in progress',
      description: 'Final inspection and measurements',
      timestamp: '2024-10-11 11:00 AM',
      user: 'QC Inspector',
      icon: 'clock' as const
    }
  ]

  
  const handleDownloadclassNamew4h4mr2ExportReport = () => {
    console.log('<Download className="w-4 h-4 mr-2" />
                Export Report clicked');
    // TODO: Implement <Download className="w-4 h-4 mr-2" />
                Export Report functionality
  };
return (
    <AdminLayout>
      <div className="p-6 bg-gradient-to-br from-blue-50/30 to-purple-50/30 dark:from-blue-900/10 dark:to-purple-900/10 min-h-screen">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4">
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent flex items-center">
                <Microscope className="w-8 h-8 mr-3 text-blue-400" />
                Lab Information Management System
              </h1>
              <p className="text-gray-200 mt-2 text-lg">
                Track lens production, quality control, and lab operations
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Buttonvariant="outline" className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 transition-all duration-200 shadow-md" onClick={handleDownloadclassNamew4h4mr2ExportReport}>
                <Download className="w-4 h-4 mr-2" />
                Export Report
              </Button>
              'use client'

import { useState } from 'react'
import AdminLayout from '../../../components/layout/AdminLayout'
import DataGrid from '../../../components/shared/DataGrid'
import Timeline from '../../../components/shared/Timeline'
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card'
import { Button } from '../../../components/ui/button'
import { Badge } from '../../../components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../../components/ui/tabs'
import { Microscope, Plus, Download, Clock, CheckCircle, XCircle, AlertTriangle, Package, Truck, Eye, Edit, X, Info, Check, X as XIcon, Eye as EyeIcon, Edit as EditIcon, Plus as PlusIcon, Download as DownloadIcon, Package as PackageIcon, Clock as ClockIcon, Info as InfoIcon, XCircle as XCircleIcon, Check as CheckIcon } from 'lucide-react'

export default function LIMSIntegrationPage() {
  const [activeTab, setActiveTab] = useState('all')

  const stats = {
    totalOrders: 234,
    inProduction: 89,
    qualityCheck: 34,
    readyForDispatch: 67,
    dispatched: 44,
    avgTurnaround: 3.2,
    qualityPassRate: 97.5
  }

  const labOrders = [
    {
      id: 'LAB-2024-001',
      orderNumber: 'ORD-001234',
      customer: 'Rajesh Kumar',
      lensType: 'Progressive',
      material: 'High-Index 1.67',
      coating: 'Blue Light + AR',
      rxLeft: { sph: -2.50, cyl: -1.50, axis: 90 },
      rxRight: { sph: -2.25, cyl: -1.25, axis: 85 },
      status: 'in_production',
      priority: 'normal',
      receivedDate: '2024-10-10',
      expectedDate: '2024-10-13',
      assignedTo: 'Lab Station 3'
    },
    {
      id: 'LAB-2024-002',
      orderNumber: 'ORD-001235',
      customer: 'Priya Sharma',
      lensType: 'Single Vision',
      material: 'Polycarbonate',
      coating: 'UV Protection',
      rxLeft: { sph: -1.50, cyl: 0, axis: 0 },
      rxRight: { sph: -1.75, cyl: 0, axis: 0 },
      status: 'quality_check',
      priority: 'high',
      receivedDate: '2024-10-09',
      expectedDate: '2024-10-11',
      assignedTo: 'Quality Station 1'
    },
    {
      id: 'LAB-2024-003',
      orderNumber: 'ORD-001236',
      customer: 'Amit Patel',
      lensType: 'Bifocal',
      material: 'Trivex',
      coating: 'Anti-Fog + Scratch Resistant',
      rxLeft: { sph: +1.50, cyl: -0.75, axis: 180 },
      rxRight: { sph: +1.75, cyl: -0.50, axis: 175 },
      status: 'ready_dispatch',
      priority: 'normal',
      receivedDate: '2024-10-08',
      expectedDate: '2024-10-10',
      completedDate: '2024-10-10',
      assignedTo: 'Packaging Station'
    }
  ]

  const getStatusBadge = (status: string) => {
    const styles = {
      in_production: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
      quality_check: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
      ready_dispatch: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
      dispatched: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
      failed_qc: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
    }
    const labels = {
      in_production: 'In Production',
      quality_check: 'Quality Check',
      ready_dispatch: 'Ready for Dispatch',
      dispatched: 'Dispatched',
      failed_qc: 'Failed QC'
    }
    return <Badge className={styles[status as keyof typeof styles]}>{labels[status as keyof typeof labels]}</Badge>
  }

  const getPriorityBadge = (priority: string) => {
    return priority === 'high' 
      ? <Badge className="bg-red-100 text-red-700">High Priority</Badge>
      : <Badge variant="outline">Normal</Badge>
  }

  const columns = [
    {
      key: 'id',
      header: 'Lab Order',
      sortable: true,
      render: (value: string, row: any) => (
        <div>
          <div className="font-semibold text-white">{value}</div>
          <div className="text-sm text-gray-200">{row.orderNumber}</div>
        </div>
      )
    },
    {
      key: 'customer',
      header: 'Customer',
      sortable: true,
      render: (value: string, row: any) => (
        <div>
          <div className="font-semibold text-white">{value}</div>
          <div className="text-sm text-gray-200">{row.lensType}</div>
        </div>
      )
    },
    {
      key: 'material',
      header: 'Specification',
      sortable: true,
      render: (value: string, row: any) => (
        <div>
          <Badge variant="outline" className="mb-1">{value}</Badge>
          <div className="text-xs text-gray-200">{row.coating}</div>
        </div>
      )
    },
    {
      key: 'receivedDate',
      header: 'Received',
      sortable: true,
      render: (value: string) => (
        <div className="text-sm text-gray-200">{value}</div>
      )
    },
    {
      key: 'expectedDate',
      header: 'Expected',
      sortable: true,
      render: (value: string) => (
        <div className="text-sm font-semibold text-white">{value}</div>
      )
    },
    {
      key: 'assignedTo',
      header: 'Station',
      sortable: true,
      render: (value: string) => (
        <Badge variant="outline">{value}</Badge>
      )
    },
    {
      key: 'priority',
      header: 'Priority',
      sortable: true,
      render: (value: string) => getPriorityBadge(value)
    },
    {
      key: 'status',
      header: 'Status',
      sortable: true,
      render: (value: string) => getStatusBadge(value)
    }
  ]

  const timelineEvents = [
    {
      id: '1',
      type: 'success' as const,
      title: 'Order received in lab',
      description: 'LAB-2024-001 assigned to Station 3',
      timestamp: '2024-10-10 09:00 AM',
      user: 'System',
      icon: 'package' as const
    },
    {
      id: '2',
      type: 'info' as const,
      title: 'Production started',
      description: 'Lens cutting and edging in progress',
      timestamp: '2024-10-10 10:30 AM',
      user: 'Technician A',
      icon: 'clock' as const
    },
    {
      id: '3',
      type: 'success' as const,
      title: 'Coating applied',
      description: 'Blue light + AR coating completed',
      timestamp: '2024-10-10 02:15 PM',
      user: 'Technician B',
      icon: 'check' as const
    },
    {
      id: '4',
      type: 'info' as const,
      title: 'Quality check in progress',
      description: 'Final inspection and measurements',
      timestamp: '2024-10-11 11:00 AM',
      user: 'QC Inspector',
      icon: 'clock' as const
    }
  ]

  
  const handlePlusclassNamew4h4mr2NewLabOrder = () => {
    console.log('<Plus className="w-4 h-4 mr-2" />
                New Lab Order clicked');
    // TODO: Implement <Plus className="w-4 h-4 mr-2" />
                New Lab Order functionality
  };
return (
    <AdminLayout>
      <div className="p-6 bg-gradient-to-br from-blue-50/30 to-purple-50/30 dark:from-blue-900/10 dark:to-purple-900/10 min-h-screen">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4">
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent flex items-center">
                <Microscope className="w-8 h-8 mr-3 text-blue-400" />
                Lab Information Management System
              </h1>
              <p className="text-gray-200 mt-2 text-lg">
                Track lens production, quality control, and lab operations
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              'use client'

import { useState } from 'react'
import AdminLayout from '../../../components/layout/AdminLayout'
import DataGrid from '../../../components/shared/DataGrid'
import Timeline from '../../../components/shared/Timeline'
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card'
import { Button } from '../../../components/ui/button'
import { Badge } from '../../../components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../../components/ui/tabs'
import { Microscope, Plus, Download, Clock, CheckCircle, XCircle, AlertTriangle, Package, Truck, Eye, Edit, X, Info, Check, X as XIcon, Eye as EyeIcon, Edit as EditIcon, Plus as PlusIcon, Download as DownloadIcon, Package as PackageIcon, Clock as ClockIcon, Info as InfoIcon, XCircle as XCircleIcon, Check as CheckIcon } from 'lucide-react'

export default function LIMSIntegrationPage() {
  const [activeTab, setActiveTab] = useState('all')

  const stats = {
    totalOrders: 234,
    inProduction: 89,
    qualityCheck: 34,
    readyForDispatch: 67,
    dispatched: 44,
    avgTurnaround: 3.2,
    qualityPassRate: 97.5
  }

  const labOrders = [
    {
      id: 'LAB-2024-001',
      orderNumber: 'ORD-001234',
      customer: 'Rajesh Kumar',
      lensType: 'Progressive',
      material: 'High-Index 1.67',
      coating: 'Blue Light + AR',
      rxLeft: { sph: -2.50, cyl: -1.50, axis: 90 },
      rxRight: { sph: -2.25, cyl: -1.25, axis: 85 },
      status: 'in_production',
      priority: 'normal',
      receivedDate: '2024-10-10',
      expectedDate: '2024-10-13',
      assignedTo: 'Lab Station 3'
    },
    {
      id: 'LAB-2024-002',
      orderNumber: 'ORD-001235',
      customer: 'Priya Sharma',
      lensType: 'Single Vision',
      material: 'Polycarbonate',
      coating: 'UV Protection',
      rxLeft: { sph: -1.50, cyl: 0, axis: 0 },
      rxRight: { sph: -1.75, cyl: 0, axis: 0 },
      status: 'quality_check',
      priority: 'high',
      receivedDate: '2024-10-09',
      expectedDate: '2024-10-11',
      assignedTo: 'Quality Station 1'
    },
    {
      id: 'LAB-2024-003',
      orderNumber: 'ORD-001236',
      customer: 'Amit Patel',
      lensType: 'Bifocal',
      material: 'Trivex',
      coating: 'Anti-Fog + Scratch Resistant',
      rxLeft: { sph: +1.50, cyl: -0.75, axis: 180 },
      rxRight: { sph: +1.75, cyl: -0.50, axis: 175 },
      status: 'ready_dispatch',
      priority: 'normal',
      receivedDate: '2024-10-08',
      expectedDate: '2024-10-10',
      completedDate: '2024-10-10',
      assignedTo: 'Packaging Station'
    }
  ]

  const getStatusBadge = (status: string) => {
    const styles = {
      in_production: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
      quality_check: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
      ready_dispatch: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
      dispatched: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
      failed_qc: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
    }
    const labels = {
      in_production: 'In Production',
      quality_check: 'Quality Check',
      ready_dispatch: 'Ready for Dispatch',
      dispatched: 'Dispatched',
      failed_qc: 'Failed QC'
    }
    return <Badge className={styles[status as keyof typeof styles]}>{labels[status as keyof typeof labels]}</Badge>
  }

  const getPriorityBadge = (priority: string) => {
    return priority === 'high' 
      ? <Badge className="bg-red-100 text-red-700">High Priority</Badge>
      : <Badge variant="outline">Normal</Badge>
  }

  const columns = [
    {
      key: 'id',
      header: 'Lab Order',
      sortable: true,
      render: (value: string, row: any) => (
        <div>
          <div className="font-semibold text-white">{value}</div>
          <div className="text-sm text-gray-200">{row.orderNumber}</div>
        </div>
      )
    },
    {
      key: 'customer',
      header: 'Customer',
      sortable: true,
      render: (value: string, row: any) => (
        <div>
          <div className="font-semibold text-white">{value}</div>
          <div className="text-sm text-gray-200">{row.lensType}</div>
        </div>
      )
    },
    {
      key: 'material',
      header: 'Specification',
      sortable: true,
      render: (value: string, row: any) => (
        <div>
          <Badge variant="outline" className="mb-1">{value}</Badge>
          <div className="text-xs text-gray-200">{row.coating}</div>
        </div>
      )
    },
    {
      key: 'receivedDate',
      header: 'Received',
      sortable: true,
      render: (value: string) => (
        <div className="text-sm text-gray-200">{value}</div>
      )
    },
    {
      key: 'expectedDate',
      header: 'Expected',
      sortable: true,
      render: (value: string) => (
        <div className="text-sm font-semibold text-white">{value}</div>
      )
    },
    {
      key: 'assignedTo',
      header: 'Station',
      sortable: true,
      render: (value: string) => (
        <Badge variant="outline">{value}</Badge>
      )
    },
    {
      key: 'priority',
      header: 'Priority',
      sortable: true,
      render: (value: string) => getPriorityBadge(value)
    },
    {
      key: 'status',
      header: 'Status',
      sortable: true,
      render: (value: string) => getStatusBadge(value)
    }
  ]

  const timelineEvents = [
    {
      id: '1',
      type: 'success' as const,
      title: 'Order received in lab',
      description: 'LAB-2024-001 assigned to Station 3',
      timestamp: '2024-10-10 09:00 AM',
      user: 'System',
      icon: 'package' as const
    },
    {
      id: '2',
      type: 'info' as const,
      title: 'Production started',
      description: 'Lens cutting and edging in progress',
      timestamp: '2024-10-10 10:30 AM',
      user: 'Technician A',
      icon: 'clock' as const
    },
    {
      id: '3',
      type: 'success' as const,
      title: 'Coating applied',
      description: 'Blue light + AR coating completed',
      timestamp: '2024-10-10 02:15 PM',
      user: 'Technician B',
      icon: 'check' as const
    },
    {
      id: '4',
      type: 'info' as const,
      title: 'Quality check in progress',
      description: 'Final inspection and measurements',
      timestamp: '2024-10-11 11:00 AM',
      user: 'QC Inspector',
      icon: 'clock' as const
    }
  ]

  
  const handleDownloadclassNamew4h4mr2ExportReport = () => {
    console.log('<Download className="w-4 h-4 mr-2" />
                Export Report clicked');
    // TODO: Implement <Download className="w-4 h-4 mr-2" />
                Export Report functionality
  };
return (
    <AdminLayout>
      <div className="p-6 bg-gradient-to-br from-blue-50/30 to-purple-50/30 dark:from-blue-900/10 dark:to-purple-900/10 min-h-screen">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4">
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent flex items-center">
                <Microscope className="w-8 h-8 mr-3 text-blue-400" />
                Lab Information Management System
              </h1>
              <p className="text-gray-200 mt-2 text-lg">
                Track lens production, quality control, and lab operations
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Buttonvariant="outline" className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 transition-all duration-200 shadow-md" onClick={handleDownloadclassNamew4h4mr2ExportReport}>
                <Download className="w-4 h-4 mr-2" />
                Export Report
              </Button>
              <ButtonclassName="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl" onClick={handlePlusclassNamew4h4mr2NewLabOrder}>
                <Plus className="w-4 h-4 mr-2" />
                New Lab Order
              </Button>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 shadow-lg border-0">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">In Production</CardTitle>
              <Clock className="h-5 w-5 text-blue-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-400">{stats.inProduction}</div>
              <p className="text-xs text-gray-200 mt-1">Active jobs</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 shadow-lg border-0">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Quality Check</CardTitle>
              <Eye className="h-5 w-5 text-yellow-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-yellow-600">{stats.qualityCheck}</div>
              <p className="text-xs text-gray-200 mt-1">Pass rate: {stats.qualityPassRate}%</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 shadow-lg border-0">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Ready to Ship</CardTitle>
              <CheckCircle className="h-5 w-5 text-green-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-400">{stats.readyForDispatch}</div>
              <p className="text-xs text-gray-200 mt-1">Awaiting dispatch</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 shadow-lg border-0">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Avg Turnaround</CardTitle>
              <Truck className="h-5 w-5 text-purple-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-purple-400">{stats.avgTurnaround} days</div>
              <p className="text-xs text-gray-200 mt-1">Processing time</p>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5 lg:w-auto lg:inline-flex">
            <TabsTrigger value="all">All Orders ({stats.totalOrders})</TabsTrigger>
            <TabsTrigger value="production">Production ({stats.inProduction})</TabsTrigger>
            <TabsTrigger value="qc">Quality Check ({stats.qualityCheck})</TabsTrigger>
            <TabsTrigger value="ready">Ready ({stats.readyForDispatch})</TabsTrigger>
            <TabsTrigger value="tracking">Track Order</TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab}>
            {activeTab !== 'tracking' ? (
              <DataGrid
                columns={columns}
                data={labOrders.filter(order => 
                  activeTab === 'all' || 
                  (activeTab === 'production' && order.status === 'in_production') ||
                  (activeTab === 'qc' && order.status === 'quality_check') ||
                  (activeTab === 'ready' && order.status === 'ready_dispatch')
                )}
                pageSize={10}
                selectable={true}
                exportable={true}
                searchable={true}
                onView={(row) => console.log('View Lab Order:', row)}
                onEdit={(row) => console.log('Edit Lab Order:', row)}
              />
            ) : (
              <Card>
                <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
                  <CardTitle>Order Tracking: LAB-2024-001</CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <Timeline events={timelineEvents} />
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </AdminLayout>
  )
}

              'use client'

import { useState } from 'react'
import AdminLayout from '../../../components/layout/AdminLayout'
import DataGrid from '../../../components/shared/DataGrid'
import Timeline from '../../../components/shared/Timeline'
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card'
import { Button } from '../../../components/ui/button'
import { Badge } from '../../../components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../../components/ui/tabs'
import { Microscope, Plus, Download, Clock, CheckCircle, XCircle, AlertTriangle, Package, Truck, Eye, Edit, X, Info, Check, X as XIcon, Eye as EyeIcon, Edit as EditIcon, Plus as PlusIcon, Download as DownloadIcon, Package as PackageIcon, Clock as ClockIcon, Info as InfoIcon, XCircle as XCircleIcon, Check as CheckIcon } from 'lucide-react'

export default function LIMSIntegrationPage() {
  const [activeTab, setActiveTab] = useState('all')

  const stats = {
    totalOrders: 234,
    inProduction: 89,
    qualityCheck: 34,
    readyForDispatch: 67,
    dispatched: 44,
    avgTurnaround: 3.2,
    qualityPassRate: 97.5
  }

  const labOrders = [
    {
      id: 'LAB-2024-001',
      orderNumber: 'ORD-001234',
      customer: 'Rajesh Kumar',
      lensType: 'Progressive',
      material: 'High-Index 1.67',
      coating: 'Blue Light + AR',
      rxLeft: { sph: -2.50, cyl: -1.50, axis: 90 },
      rxRight: { sph: -2.25, cyl: -1.25, axis: 85 },
      status: 'in_production',
      priority: 'normal',
      receivedDate: '2024-10-10',
      expectedDate: '2024-10-13',
      assignedTo: 'Lab Station 3'
    },
    {
      id: 'LAB-2024-002',
      orderNumber: 'ORD-001235',
      customer: 'Priya Sharma',
      lensType: 'Single Vision',
      material: 'Polycarbonate',
      coating: 'UV Protection',
      rxLeft: { sph: -1.50, cyl: 0, axis: 0 },
      rxRight: { sph: -1.75, cyl: 0, axis: 0 },
      status: 'quality_check',
      priority: 'high',
      receivedDate: '2024-10-09',
      expectedDate: '2024-10-11',
      assignedTo: 'Quality Station 1'
    },
    {
      id: 'LAB-2024-003',
      orderNumber: 'ORD-001236',
      customer: 'Amit Patel',
      lensType: 'Bifocal',
      material: 'Trivex',
      coating: 'Anti-Fog + Scratch Resistant',
      rxLeft: { sph: +1.50, cyl: -0.75, axis: 180 },
      rxRight: { sph: +1.75, cyl: -0.50, axis: 175 },
      status: 'ready_dispatch',
      priority: 'normal',
      receivedDate: '2024-10-08',
      expectedDate: '2024-10-10',
      completedDate: '2024-10-10',
      assignedTo: 'Packaging Station'
    }
  ]

  const getStatusBadge = (status: string) => {
    const styles = {
      in_production: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
      quality_check: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
      ready_dispatch: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
      dispatched: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
      failed_qc: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
    }
    const labels = {
      in_production: 'In Production',
      quality_check: 'Quality Check',
      ready_dispatch: 'Ready for Dispatch',
      dispatched: 'Dispatched',
      failed_qc: 'Failed QC'
    }
    return <Badge className={styles[status as keyof typeof styles]}>{labels[status as keyof typeof labels]}</Badge>
  }

  const getPriorityBadge = (priority: string) => {
    return priority === 'high' 
      ? <Badge className="bg-red-100 text-red-700">High Priority</Badge>
      : <Badge variant="outline">Normal</Badge>
  }

  const columns = [
    {
      key: 'id',
      header: 'Lab Order',
      sortable: true,
      render: (value: string, row: any) => (
        <div>
          <div className="font-semibold text-white">{value}</div>
          <div className="text-sm text-gray-200">{row.orderNumber}</div>
        </div>
      )
    },
    {
      key: 'customer',
      header: 'Customer',
      sortable: true,
      render: (value: string, row: any) => (
        <div>
          <div className="font-semibold text-white">{value}</div>
          <div className="text-sm text-gray-200">{row.lensType}</div>
        </div>
      )
    },
    {
      key: 'material',
      header: 'Specification',
      sortable: true,
      render: (value: string, row: any) => (
        <div>
          <Badge variant="outline" className="mb-1">{value}</Badge>
          <div className="text-xs text-gray-200">{row.coating}</div>
        </div>
      )
    },
    {
      key: 'receivedDate',
      header: 'Received',
      sortable: true,
      render: (value: string) => (
        <div className="text-sm text-gray-200">{value}</div>
      )
    },
    {
      key: 'expectedDate',
      header: 'Expected',
      sortable: true,
      render: (value: string) => (
        <div className="text-sm font-semibold text-white">{value}</div>
      )
    },
    {
      key: 'assignedTo',
      header: 'Station',
      sortable: true,
      render: (value: string) => (
        <Badge variant="outline">{value}</Badge>
      )
    },
    {
      key: 'priority',
      header: 'Priority',
      sortable: true,
      render: (value: string) => getPriorityBadge(value)
    },
    {
      key: 'status',
      header: 'Status',
      sortable: true,
      render: (value: string) => getStatusBadge(value)
    }
  ]

  const timelineEvents = [
    {
      id: '1',
      type: 'success' as const,
      title: 'Order received in lab',
      description: 'LAB-2024-001 assigned to Station 3',
      timestamp: '2024-10-10 09:00 AM',
      user: 'System',
      icon: 'package' as const
    },
    {
      id: '2',
      type: 'info' as const,
      title: 'Production started',
      description: 'Lens cutting and edging in progress',
      timestamp: '2024-10-10 10:30 AM',
      user: 'Technician A',
      icon: 'clock' as const
    },
    {
      id: '3',
      type: 'success' as const,
      title: 'Coating applied',
      description: 'Blue light + AR coating completed',
      timestamp: '2024-10-10 02:15 PM',
      user: 'Technician B',
      icon: 'check' as const
    },
    {
      id: '4',
      type: 'info' as const,
      title: 'Quality check in progress',
      description: 'Final inspection and measurements',
      timestamp: '2024-10-11 11:00 AM',
      user: 'QC Inspector',
      icon: 'clock' as const
    }
  ]

  
  const handlePlusclassNamew4h4mr2NewLabOrder = () => {
    console.log('<Plus className="w-4 h-4 mr-2" />
                New Lab Order clicked');
    // TODO: Implement <Plus className="w-4 h-4 mr-2" />
                New Lab Order functionality
  };
return (
    <AdminLayout>
      <div className="p-6 bg-gradient-to-br from-blue-50/30 to-purple-50/30 dark:from-blue-900/10 dark:to-purple-900/10 min-h-screen">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4">
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent flex items-center">
                <Microscope className="w-8 h-8 mr-3 text-blue-400" />
                Lab Information Management System
              </h1>
              <p className="text-gray-200 mt-2 text-lg">
                Track lens production, quality control, and lab operations
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button variant="outline" className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 transition-all duration-200 shadow-md">
                <Download className="w-4 h-4 mr-2" />
                Export Report
              </Button>
              <ButtonclassName="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl" onClick={handlePlusclassNamew4h4mr2NewLabOrder}>
                <Plus className="w-4 h-4 mr-2" />
                New Lab Order
              </Button>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 shadow-lg border-0">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">In Production</CardTitle>
              <Clock className="h-5 w-5 text-blue-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-400">{stats.inProduction}</div>
              <p className="text-xs text-gray-200 mt-1">Active jobs</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 shadow-lg border-0">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Quality Check</CardTitle>
              <Eye className="h-5 w-5 text-yellow-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-yellow-600">{stats.qualityCheck}</div>
              <p className="text-xs text-gray-200 mt-1">Pass rate: {stats.qualityPassRate}%</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 shadow-lg border-0">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Ready to Ship</CardTitle>
              <CheckCircle className="h-5 w-5 text-green-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-400">{stats.readyForDispatch}</div>
              <p className="text-xs text-gray-200 mt-1">Awaiting dispatch</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 shadow-lg border-0">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Avg Turnaround</CardTitle>
              <Truck className="h-5 w-5 text-purple-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-purple-400">{stats.avgTurnaround} days</div>
              <p className="text-xs text-gray-200 mt-1">Processing time</p>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5 lg:w-auto lg:inline-flex">
            <TabsTrigger value="all">All Orders ({stats.totalOrders})</TabsTrigger>
            <TabsTrigger value="production">Production ({stats.inProduction})</TabsTrigger>
            <TabsTrigger value="qc">Quality Check ({stats.qualityCheck})</TabsTrigger>
            <TabsTrigger value="ready">Ready ({stats.readyForDispatch})</TabsTrigger>
            <TabsTrigger value="tracking">Track Order</TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab}>
            {activeTab !== 'tracking' ? (
              <DataGrid
                columns={columns}
                data={labOrders.filter(order => 
                  activeTab === 'all' || 
                  (activeTab === 'production' && order.status === 'in_production') ||
                  (activeTab === 'qc' && order.status === 'quality_check') ||
                  (activeTab === 'ready' && order.status === 'ready_dispatch')
                )}
                pageSize={10}
                selectable={true}
                exportable={true}
                searchable={true}
                onView={(row) => console.log('View Lab Order:', row)}
                onEdit={(row) => console.log('Edit Lab Order:', row)}
              />
            ) : (
              <Card>
                <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
                  <CardTitle>Order Tracking: LAB-2024-001</CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <Timeline events={timelineEvents} />
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </AdminLayout>
  )
}

            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 shadow-lg border-0">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">In Production</CardTitle>
              <Clock className="h-5 w-5 text-blue-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-400">{stats.inProduction}</div>
              <p className="text-xs text-gray-200 mt-1">Active jobs</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 shadow-lg border-0">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Quality Check</CardTitle>
              <Eye className="h-5 w-5 text-yellow-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-yellow-600">{stats.qualityCheck}</div>
              <p className="text-xs text-gray-200 mt-1">Pass rate: {stats.qualityPassRate}%</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 shadow-lg border-0">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Ready to Ship</CardTitle>
              <CheckCircle className="h-5 w-5 text-green-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-400">{stats.readyForDispatch}</div>
              <p className="text-xs text-gray-200 mt-1">Awaiting dispatch</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 shadow-lg border-0">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Avg Turnaround</CardTitle>
              <Truck className="h-5 w-5 text-purple-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-purple-400">{stats.avgTurnaround} days</div>
              <p className="text-xs text-gray-200 mt-1">Processing time</p>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5 lg:w-auto lg:inline-flex">
            <TabsTrigger value="all">All Orders ({stats.totalOrders})</TabsTrigger>
            <TabsTrigger value="production">Production ({stats.inProduction})</TabsTrigger>
            <TabsTrigger value="qc">Quality Check ({stats.qualityCheck})</TabsTrigger>
            <TabsTrigger value="ready">Ready ({stats.readyForDispatch})</TabsTrigger>
            <TabsTrigger value="tracking">Track Order</TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab}>
            {activeTab !== 'tracking' ? (
              <DataGrid
                columns={columns}
                data={labOrders.filter(order => 
                  activeTab === 'all' || 
                  (activeTab === 'production' && order.status === 'in_production') ||
                  (activeTab === 'qc' && order.status === 'quality_check') ||
                  (activeTab === 'ready' && order.status === 'ready_dispatch')
                )}
                pageSize={10}
                selectable={true}
                exportable={true}
                searchable={true}
                onView={(row) => console.log('View Lab Order:', row)}
                onEdit={(row) => console.log('Edit Lab Order:', row)}
              />
            ) : (
              <Card>
                <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
                  <CardTitle>Order Tracking: LAB-2024-001</CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <Timeline events={timelineEvents} />
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </AdminLayout>
  )
}

            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 shadow-lg border-0">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">In Production</CardTitle>
              <Clock className="h-5 w-5 text-blue-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-400">{stats.inProduction}</div>
              <p className="text-xs text-gray-200 mt-1">Active jobs</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 shadow-lg border-0">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Quality Check</CardTitle>
              <Eye className="h-5 w-5 text-yellow-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-yellow-600">{stats.qualityCheck}</div>
              <p className="text-xs text-gray-200 mt-1">Pass rate: {stats.qualityPassRate}%</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 shadow-lg border-0">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Ready to Ship</CardTitle>
              <CheckCircle className="h-5 w-5 text-green-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-400">{stats.readyForDispatch}</div>
              <p className="text-xs text-gray-200 mt-1">Awaiting dispatch</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 shadow-lg border-0">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Avg Turnaround</CardTitle>
              <Truck className="h-5 w-5 text-purple-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-purple-400">{stats.avgTurnaround} days</div>
              <p className="text-xs text-gray-200 mt-1">Processing time</p>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5 lg:w-auto lg:inline-flex">
            <TabsTrigger value="all">All Orders ({stats.totalOrders})</TabsTrigger>
            <TabsTrigger value="production">Production ({stats.inProduction})</TabsTrigger>
            <TabsTrigger value="qc">Quality Check ({stats.qualityCheck})</TabsTrigger>
            <TabsTrigger value="ready">Ready ({stats.readyForDispatch})</TabsTrigger>
            <TabsTrigger value="tracking">Track Order</TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab}>
            {activeTab !== 'tracking' ? (
              <DataGrid
                columns={columns}
                data={labOrders.filter(order => 
                  activeTab === 'all' || 
                  (activeTab === 'production' && order.status === 'in_production') ||
                  (activeTab === 'qc' && order.status === 'quality_check') ||
                  (activeTab === 'ready' && order.status === 'ready_dispatch')
                )}
                pageSize={10}
                selectable={true}
                exportable={true}
                searchable={true}
                onView={(row) => console.log('View Lab Order:', row)}
                onEdit={(row) => console.log('Edit Lab Order:', row)}
              />
            ) : (
              <Card>
                <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
                  <CardTitle>Order Tracking: LAB-2024-001</CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <Timeline events={timelineEvents} />
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </AdminLayout>
  )
}

              'use client'

import { useState } from 'react'
import AdminLayout from '../../../components/layout/AdminLayout'
import DataGrid from '../../../components/shared/DataGrid'
import Timeline from '../../../components/shared/Timeline'
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card'
import { Button } from '../../../components/ui/button'
import { Badge } from '../../../components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../../components/ui/tabs'
import { Microscope, Plus, Download, Clock, CheckCircle, XCircle, AlertTriangle, Package, Truck, Eye, Edit, X, Info, Check, X as XIcon, Eye as EyeIcon, Edit as EditIcon, Plus as PlusIcon, Download as DownloadIcon, Package as PackageIcon, Clock as ClockIcon, Info as InfoIcon, XCircle as XCircleIcon, Check as CheckIcon } from 'lucide-react'

export default function LIMSIntegrationPage() {
  const [activeTab, setActiveTab] = useState('all')

  const stats = {
    totalOrders: 234,
    inProduction: 89,
    qualityCheck: 34,
    readyForDispatch: 67,
    dispatched: 44,
    avgTurnaround: 3.2,
    qualityPassRate: 97.5
  }

  const labOrders = [
    {
      id: 'LAB-2024-001',
      orderNumber: 'ORD-001234',
      customer: 'Rajesh Kumar',
      lensType: 'Progressive',
      material: 'High-Index 1.67',
      coating: 'Blue Light + AR',
      rxLeft: { sph: -2.50, cyl: -1.50, axis: 90 },
      rxRight: { sph: -2.25, cyl: -1.25, axis: 85 },
      status: 'in_production',
      priority: 'normal',
      receivedDate: '2024-10-10',
      expectedDate: '2024-10-13',
      assignedTo: 'Lab Station 3'
    },
    {
      id: 'LAB-2024-002',
      orderNumber: 'ORD-001235',
      customer: 'Priya Sharma',
      lensType: 'Single Vision',
      material: 'Polycarbonate',
      coating: 'UV Protection',
      rxLeft: { sph: -1.50, cyl: 0, axis: 0 },
      rxRight: { sph: -1.75, cyl: 0, axis: 0 },
      status: 'quality_check',
      priority: 'high',
      receivedDate: '2024-10-09',
      expectedDate: '2024-10-11',
      assignedTo: 'Quality Station 1'
    },
    {
      id: 'LAB-2024-003',
      orderNumber: 'ORD-001236',
      customer: 'Amit Patel',
      lensType: 'Bifocal',
      material: 'Trivex',
      coating: 'Anti-Fog + Scratch Resistant',
      rxLeft: { sph: +1.50, cyl: -0.75, axis: 180 },
      rxRight: { sph: +1.75, cyl: -0.50, axis: 175 },
      status: 'ready_dispatch',
      priority: 'normal',
      receivedDate: '2024-10-08',
      expectedDate: '2024-10-10',
      completedDate: '2024-10-10',
      assignedTo: 'Packaging Station'
    }
  ]

  const getStatusBadge = (status: string) => {
    const styles = {
      in_production: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
      quality_check: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
      ready_dispatch: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
      dispatched: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
      failed_qc: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
    }
    const labels = {
      in_production: 'In Production',
      quality_check: 'Quality Check',
      ready_dispatch: 'Ready for Dispatch',
      dispatched: 'Dispatched',
      failed_qc: 'Failed QC'
    }
    return <Badge className={styles[status as keyof typeof styles]}>{labels[status as keyof typeof labels]}</Badge>
  }

  const getPriorityBadge = (priority: string) => {
    return priority === 'high' 
      ? <Badge className="bg-red-100 text-red-700">High Priority</Badge>
      : <Badge variant="outline">Normal</Badge>
  }

  const columns = [
    {
      key: 'id',
      header: 'Lab Order',
      sortable: true,
      render: (value: string, row: any) => (
        <div>
          <div className="font-semibold text-white">{value}</div>
          <div className="text-sm text-gray-200">{row.orderNumber}</div>
        </div>
      )
    },
    {
      key: 'customer',
      header: 'Customer',
      sortable: true,
      render: (value: string, row: any) => (
        <div>
          <div className="font-semibold text-white">{value}</div>
          <div className="text-sm text-gray-200">{row.lensType}</div>
        </div>
      )
    },
    {
      key: 'material',
      header: 'Specification',
      sortable: true,
      render: (value: string, row: any) => (
        <div>
          <Badge variant="outline" className="mb-1">{value}</Badge>
          <div className="text-xs text-gray-200">{row.coating}</div>
        </div>
      )
    },
    {
      key: 'receivedDate',
      header: 'Received',
      sortable: true,
      render: (value: string) => (
        <div className="text-sm text-gray-200">{value}</div>
      )
    },
    {
      key: 'expectedDate',
      header: 'Expected',
      sortable: true,
      render: (value: string) => (
        <div className="text-sm font-semibold text-white">{value}</div>
      )
    },
    {
      key: 'assignedTo',
      header: 'Station',
      sortable: true,
      render: (value: string) => (
        <Badge variant="outline">{value}</Badge>
      )
    },
    {
      key: 'priority',
      header: 'Priority',
      sortable: true,
      render: (value: string) => getPriorityBadge(value)
    },
    {
      key: 'status',
      header: 'Status',
      sortable: true,
      render: (value: string) => getStatusBadge(value)
    }
  ]

  const timelineEvents = [
    {
      id: '1',
      type: 'success' as const,
      title: 'Order received in lab',
      description: 'LAB-2024-001 assigned to Station 3',
      timestamp: '2024-10-10 09:00 AM',
      user: 'System',
      icon: 'package' as const
    },
    {
      id: '2',
      type: 'info' as const,
      title: 'Production started',
      description: 'Lens cutting and edging in progress',
      timestamp: '2024-10-10 10:30 AM',
      user: 'Technician A',
      icon: 'clock' as const
    },
    {
      id: '3',
      type: 'success' as const,
      title: 'Coating applied',
      description: 'Blue light + AR coating completed',
      timestamp: '2024-10-10 02:15 PM',
      user: 'Technician B',
      icon: 'check' as const
    },
    {
      id: '4',
      type: 'info' as const,
      title: 'Quality check in progress',
      description: 'Final inspection and measurements',
      timestamp: '2024-10-11 11:00 AM',
      user: 'QC Inspector',
      icon: 'clock' as const
    }
  ]

  
  const handlePlusclassNamew4h4mr2NewLabOrder = () => {
    console.log('<Plus className="w-4 h-4 mr-2" />
                New Lab Order clicked');
    // TODO: Implement <Plus className="w-4 h-4 mr-2" />
                New Lab Order functionality
  };
return (
    <AdminLayout>
      <div className="p-6 bg-gradient-to-br from-blue-50/30 to-purple-50/30 dark:from-blue-900/10 dark:to-purple-900/10 min-h-screen">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4">
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent flex items-center">
                <Microscope className="w-8 h-8 mr-3 text-blue-400" />
                Lab Information Management System
              </h1>
              <p className="text-gray-200 mt-2 text-lg">
                Track lens production, quality control, and lab operations
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              'use client'

import { useState } from 'react'
import AdminLayout from '../../../components/layout/AdminLayout'
import DataGrid from '../../../components/shared/DataGrid'
import Timeline from '../../../components/shared/Timeline'
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card'
import { Button } from '../../../components/ui/button'
import { Badge } from '../../../components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../../components/ui/tabs'
import { Microscope, Plus, Download, Clock, CheckCircle, XCircle, AlertTriangle, Package, Truck, Eye, Edit, X, Info, Check, X as XIcon, Eye as EyeIcon, Edit as EditIcon, Plus as PlusIcon, Download as DownloadIcon, Package as PackageIcon, Clock as ClockIcon, Info as InfoIcon, XCircle as XCircleIcon, Check as CheckIcon } from 'lucide-react'

export default function LIMSIntegrationPage() {
  const [activeTab, setActiveTab] = useState('all')

  const stats = {
    totalOrders: 234,
    inProduction: 89,
    qualityCheck: 34,
    readyForDispatch: 67,
    dispatched: 44,
    avgTurnaround: 3.2,
    qualityPassRate: 97.5
  }

  const labOrders = [
    {
      id: 'LAB-2024-001',
      orderNumber: 'ORD-001234',
      customer: 'Rajesh Kumar',
      lensType: 'Progressive',
      material: 'High-Index 1.67',
      coating: 'Blue Light + AR',
      rxLeft: { sph: -2.50, cyl: -1.50, axis: 90 },
      rxRight: { sph: -2.25, cyl: -1.25, axis: 85 },
      status: 'in_production',
      priority: 'normal',
      receivedDate: '2024-10-10',
      expectedDate: '2024-10-13',
      assignedTo: 'Lab Station 3'
    },
    {
      id: 'LAB-2024-002',
      orderNumber: 'ORD-001235',
      customer: 'Priya Sharma',
      lensType: 'Single Vision',
      material: 'Polycarbonate',
      coating: 'UV Protection',
      rxLeft: { sph: -1.50, cyl: 0, axis: 0 },
      rxRight: { sph: -1.75, cyl: 0, axis: 0 },
      status: 'quality_check',
      priority: 'high',
      receivedDate: '2024-10-09',
      expectedDate: '2024-10-11',
      assignedTo: 'Quality Station 1'
    },
    {
      id: 'LAB-2024-003',
      orderNumber: 'ORD-001236',
      customer: 'Amit Patel',
      lensType: 'Bifocal',
      material: 'Trivex',
      coating: 'Anti-Fog + Scratch Resistant',
      rxLeft: { sph: +1.50, cyl: -0.75, axis: 180 },
      rxRight: { sph: +1.75, cyl: -0.50, axis: 175 },
      status: 'ready_dispatch',
      priority: 'normal',
      receivedDate: '2024-10-08',
      expectedDate: '2024-10-10',
      completedDate: '2024-10-10',
      assignedTo: 'Packaging Station'
    }
  ]

  const getStatusBadge = (status: string) => {
    const styles = {
      in_production: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
      quality_check: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
      ready_dispatch: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
      dispatched: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
      failed_qc: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
    }
    const labels = {
      in_production: 'In Production',
      quality_check: 'Quality Check',
      ready_dispatch: 'Ready for Dispatch',
      dispatched: 'Dispatched',
      failed_qc: 'Failed QC'
    }
    return <Badge className={styles[status as keyof typeof styles]}>{labels[status as keyof typeof labels]}</Badge>
  }

  const getPriorityBadge = (priority: string) => {
    return priority === 'high' 
      ? <Badge className="bg-red-100 text-red-700">High Priority</Badge>
      : <Badge variant="outline">Normal</Badge>
  }

  const columns = [
    {
      key: 'id',
      header: 'Lab Order',
      sortable: true,
      render: (value: string, row: any) => (
        <div>
          <div className="font-semibold text-white">{value}</div>
          <div className="text-sm text-gray-200">{row.orderNumber}</div>
        </div>
      )
    },
    {
      key: 'customer',
      header: 'Customer',
      sortable: true,
      render: (value: string, row: any) => (
        <div>
          <div className="font-semibold text-white">{value}</div>
          <div className="text-sm text-gray-200">{row.lensType}</div>
        </div>
      )
    },
    {
      key: 'material',
      header: 'Specification',
      sortable: true,
      render: (value: string, row: any) => (
        <div>
          <Badge variant="outline" className="mb-1">{value}</Badge>
          <div className="text-xs text-gray-200">{row.coating}</div>
        </div>
      )
    },
    {
      key: 'receivedDate',
      header: 'Received',
      sortable: true,
      render: (value: string) => (
        <div className="text-sm text-gray-200">{value}</div>
      )
    },
    {
      key: 'expectedDate',
      header: 'Expected',
      sortable: true,
      render: (value: string) => (
        <div className="text-sm font-semibold text-white">{value}</div>
      )
    },
    {
      key: 'assignedTo',
      header: 'Station',
      sortable: true,
      render: (value: string) => (
        <Badge variant="outline">{value}</Badge>
      )
    },
    {
      key: 'priority',
      header: 'Priority',
      sortable: true,
      render: (value: string) => getPriorityBadge(value)
    },
    {
      key: 'status',
      header: 'Status',
      sortable: true,
      render: (value: string) => getStatusBadge(value)
    }
  ]

  const timelineEvents = [
    {
      id: '1',
      type: 'success' as const,
      title: 'Order received in lab',
      description: 'LAB-2024-001 assigned to Station 3',
      timestamp: '2024-10-10 09:00 AM',
      user: 'System',
      icon: 'package' as const
    },
    {
      id: '2',
      type: 'info' as const,
      title: 'Production started',
      description: 'Lens cutting and edging in progress',
      timestamp: '2024-10-10 10:30 AM',
      user: 'Technician A',
      icon: 'clock' as const
    },
    {
      id: '3',
      type: 'success' as const,
      title: 'Coating applied',
      description: 'Blue light + AR coating completed',
      timestamp: '2024-10-10 02:15 PM',
      user: 'Technician B',
      icon: 'check' as const
    },
    {
      id: '4',
      type: 'info' as const,
      title: 'Quality check in progress',
      description: 'Final inspection and measurements',
      timestamp: '2024-10-11 11:00 AM',
      user: 'QC Inspector',
      icon: 'clock' as const
    }
  ]

  
  const handleDownloadclassNamew4h4mr2ExportReport = () => {
    console.log('<Download className="w-4 h-4 mr-2" />
                Export Report clicked');
    // TODO: Implement <Download className="w-4 h-4 mr-2" />
                Export Report functionality
  };
return (
    <AdminLayout>
      <div className="p-6 bg-gradient-to-br from-blue-50/30 to-purple-50/30 dark:from-blue-900/10 dark:to-purple-900/10 min-h-screen">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4">
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent flex items-center">
                <Microscope className="w-8 h-8 mr-3 text-blue-400" />
                Lab Information Management System
              </h1>
              <p className="text-gray-200 mt-2 text-lg">
                Track lens production, quality control, and lab operations
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              'use client'

import { useState } from 'react'
import AdminLayout from '../../../components/layout/AdminLayout'
import DataGrid from '../../../components/shared/DataGrid'
import Timeline from '../../../components/shared/Timeline'
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card'
import { Button } from '../../../components/ui/button'
import { Badge } from '../../../components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../../components/ui/tabs'
import { Microscope, Plus, Download, Clock, CheckCircle, XCircle, AlertTriangle, Package, Truck, Eye, Edit, X, Info, Check, X as XIcon, Eye as EyeIcon, Edit as EditIcon, Plus as PlusIcon, Download as DownloadIcon, Package as PackageIcon, Clock as ClockIcon, Info as InfoIcon, XCircle as XCircleIcon, Check as CheckIcon } from 'lucide-react'

export default function LIMSIntegrationPage() {
  const [activeTab, setActiveTab] = useState('all')

  const stats = {
    totalOrders: 234,
    inProduction: 89,
    qualityCheck: 34,
    readyForDispatch: 67,
    dispatched: 44,
    avgTurnaround: 3.2,
    qualityPassRate: 97.5
  }

  const labOrders = [
    {
      id: 'LAB-2024-001',
      orderNumber: 'ORD-001234',
      customer: 'Rajesh Kumar',
      lensType: 'Progressive',
      material: 'High-Index 1.67',
      coating: 'Blue Light + AR',
      rxLeft: { sph: -2.50, cyl: -1.50, axis: 90 },
      rxRight: { sph: -2.25, cyl: -1.25, axis: 85 },
      status: 'in_production',
      priority: 'normal',
      receivedDate: '2024-10-10',
      expectedDate: '2024-10-13',
      assignedTo: 'Lab Station 3'
    },
    {
      id: 'LAB-2024-002',
      orderNumber: 'ORD-001235',
      customer: 'Priya Sharma',
      lensType: 'Single Vision',
      material: 'Polycarbonate',
      coating: 'UV Protection',
      rxLeft: { sph: -1.50, cyl: 0, axis: 0 },
      rxRight: { sph: -1.75, cyl: 0, axis: 0 },
      status: 'quality_check',
      priority: 'high',
      receivedDate: '2024-10-09',
      expectedDate: '2024-10-11',
      assignedTo: 'Quality Station 1'
    },
    {
      id: 'LAB-2024-003',
      orderNumber: 'ORD-001236',
      customer: 'Amit Patel',
      lensType: 'Bifocal',
      material: 'Trivex',
      coating: 'Anti-Fog + Scratch Resistant',
      rxLeft: { sph: +1.50, cyl: -0.75, axis: 180 },
      rxRight: { sph: +1.75, cyl: -0.50, axis: 175 },
      status: 'ready_dispatch',
      priority: 'normal',
      receivedDate: '2024-10-08',
      expectedDate: '2024-10-10',
      completedDate: '2024-10-10',
      assignedTo: 'Packaging Station'
    }
  ]

  const getStatusBadge = (status: string) => {
    const styles = {
      in_production: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
      quality_check: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
      ready_dispatch: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
      dispatched: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
      failed_qc: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
    }
    const labels = {
      in_production: 'In Production',
      quality_check: 'Quality Check',
      ready_dispatch: 'Ready for Dispatch',
      dispatched: 'Dispatched',
      failed_qc: 'Failed QC'
    }
    return <Badge className={styles[status as keyof typeof styles]}>{labels[status as keyof typeof labels]}</Badge>
  }

  const getPriorityBadge = (priority: string) => {
    return priority === 'high' 
      ? <Badge className="bg-red-100 text-red-700">High Priority</Badge>
      : <Badge variant="outline">Normal</Badge>
  }

  const columns = [
    {
      key: 'id',
      header: 'Lab Order',
      sortable: true,
      render: (value: string, row: any) => (
        <div>
          <div className="font-semibold text-white">{value}</div>
          <div className="text-sm text-gray-200">{row.orderNumber}</div>
        </div>
      )
    },
    {
      key: 'customer',
      header: 'Customer',
      sortable: true,
      render: (value: string, row: any) => (
        <div>
          <div className="font-semibold text-white">{value}</div>
          <div className="text-sm text-gray-200">{row.lensType}</div>
        </div>
      )
    },
    {
      key: 'material',
      header: 'Specification',
      sortable: true,
      render: (value: string, row: any) => (
        <div>
          <Badge variant="outline" className="mb-1">{value}</Badge>
          <div className="text-xs text-gray-200">{row.coating}</div>
        </div>
      )
    },
    {
      key: 'receivedDate',
      header: 'Received',
      sortable: true,
      render: (value: string) => (
        <div className="text-sm text-gray-200">{value}</div>
      )
    },
    {
      key: 'expectedDate',
      header: 'Expected',
      sortable: true,
      render: (value: string) => (
        <div className="text-sm font-semibold text-white">{value}</div>
      )
    },
    {
      key: 'assignedTo',
      header: 'Station',
      sortable: true,
      render: (value: string) => (
        <Badge variant="outline">{value}</Badge>
      )
    },
    {
      key: 'priority',
      header: 'Priority',
      sortable: true,
      render: (value: string) => getPriorityBadge(value)
    },
    {
      key: 'status',
      header: 'Status',
      sortable: true,
      render: (value: string) => getStatusBadge(value)
    }
  ]

  const timelineEvents = [
    {
      id: '1',
      type: 'success' as const,
      title: 'Order received in lab',
      description: 'LAB-2024-001 assigned to Station 3',
      timestamp: '2024-10-10 09:00 AM',
      user: 'System',
      icon: 'package' as const
    },
    {
      id: '2',
      type: 'info' as const,
      title: 'Production started',
      description: 'Lens cutting and edging in progress',
      timestamp: '2024-10-10 10:30 AM',
      user: 'Technician A',
      icon: 'clock' as const
    },
    {
      id: '3',
      type: 'success' as const,
      title: 'Coating applied',
      description: 'Blue light + AR coating completed',
      timestamp: '2024-10-10 02:15 PM',
      user: 'Technician B',
      icon: 'check' as const
    },
    {
      id: '4',
      type: 'info' as const,
      title: 'Quality check in progress',
      description: 'Final inspection and measurements',
      timestamp: '2024-10-11 11:00 AM',
      user: 'QC Inspector',
      icon: 'clock' as const
    }
  ]

  
  const handleDownloadclassNamew4h4mr2ExportReport = () => {
    console.log('<Download className="w-4 h-4 mr-2" />
                Export Report clicked');
    // TODO: Implement <Download className="w-4 h-4 mr-2" />
                Export Report functionality
  };
return (
    <AdminLayout>
      <div className="p-6 bg-gradient-to-br from-blue-50/30 to-purple-50/30 dark:from-blue-900/10 dark:to-purple-900/10 min-h-screen">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4">
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent flex items-center">
                <Microscope className="w-8 h-8 mr-3 text-blue-400" />
                Lab Information Management System
              </h1>
              <p className="text-gray-200 mt-2 text-lg">
                Track lens production, quality control, and lab operations
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Buttonvariant="outline" className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 transition-all duration-200 shadow-md" onClick={handleDownloadclassNamew4h4mr2ExportReport}>
                <Download className="w-4 h-4 mr-2" />
                Export Report
              </Button>
              <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl">
                <Plus className="w-4 h-4 mr-2" />
                New Lab Order
              </Button>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 shadow-lg border-0">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">In Production</CardTitle>
              <Clock className="h-5 w-5 text-blue-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-400">{stats.inProduction}</div>
              <p className="text-xs text-gray-200 mt-1">Active jobs</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 shadow-lg border-0">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Quality Check</CardTitle>
              <Eye className="h-5 w-5 text-yellow-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-yellow-600">{stats.qualityCheck}</div>
              <p className="text-xs text-gray-200 mt-1">Pass rate: {stats.qualityPassRate}%</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 shadow-lg border-0">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Ready to Ship</CardTitle>
              <CheckCircle className="h-5 w-5 text-green-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-400">{stats.readyForDispatch}</div>
              <p className="text-xs text-gray-200 mt-1">Awaiting dispatch</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 shadow-lg border-0">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Avg Turnaround</CardTitle>
              <Truck className="h-5 w-5 text-purple-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-purple-400">{stats.avgTurnaround} days</div>
              <p className="text-xs text-gray-200 mt-1">Processing time</p>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5 lg:w-auto lg:inline-flex">
            <TabsTrigger value="all">All Orders ({stats.totalOrders})</TabsTrigger>
            <TabsTrigger value="production">Production ({stats.inProduction})</TabsTrigger>
            <TabsTrigger value="qc">Quality Check ({stats.qualityCheck})</TabsTrigger>
            <TabsTrigger value="ready">Ready ({stats.readyForDispatch})</TabsTrigger>
            <TabsTrigger value="tracking">Track Order</TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab}>
            {activeTab !== 'tracking' ? (
              <DataGrid
                columns={columns}
                data={labOrders.filter(order => 
                  activeTab === 'all' || 
                  (activeTab === 'production' && order.status === 'in_production') ||
                  (activeTab === 'qc' && order.status === 'quality_check') ||
                  (activeTab === 'ready' && order.status === 'ready_dispatch')
                )}
                pageSize={10}
                selectable={true}
                exportable={true}
                searchable={true}
                onView={(row) => console.log('View Lab Order:', row)}
                onEdit={(row) => console.log('Edit Lab Order:', row)}
              />
            ) : (
              <Card>
                <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
                  <CardTitle>Order Tracking: LAB-2024-001</CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <Timeline events={timelineEvents} />
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </AdminLayout>
  )
}

              'use client'

import { useState } from 'react'
import AdminLayout from '../../../components/layout/AdminLayout'
import DataGrid from '../../../components/shared/DataGrid'
import Timeline from '../../../components/shared/Timeline'
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card'
import { Button } from '../../../components/ui/button'
import { Badge } from '../../../components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../../components/ui/tabs'
import { Microscope, Plus, Download, Clock, CheckCircle, XCircle, AlertTriangle, Package, Truck, Eye, Edit, X, Info, Check, X as XIcon, Eye as EyeIcon, Edit as EditIcon, Plus as PlusIcon, Download as DownloadIcon, Package as PackageIcon, Clock as ClockIcon, Info as InfoIcon, XCircle as XCircleIcon, Check as CheckIcon } from 'lucide-react'

export default function LIMSIntegrationPage() {
  const [activeTab, setActiveTab] = useState('all')

  const stats = {
    totalOrders: 234,
    inProduction: 89,
    qualityCheck: 34,
    readyForDispatch: 67,
    dispatched: 44,
    avgTurnaround: 3.2,
    qualityPassRate: 97.5
  }

  const labOrders = [
    {
      id: 'LAB-2024-001',
      orderNumber: 'ORD-001234',
      customer: 'Rajesh Kumar',
      lensType: 'Progressive',
      material: 'High-Index 1.67',
      coating: 'Blue Light + AR',
      rxLeft: { sph: -2.50, cyl: -1.50, axis: 90 },
      rxRight: { sph: -2.25, cyl: -1.25, axis: 85 },
      status: 'in_production',
      priority: 'normal',
      receivedDate: '2024-10-10',
      expectedDate: '2024-10-13',
      assignedTo: 'Lab Station 3'
    },
    {
      id: 'LAB-2024-002',
      orderNumber: 'ORD-001235',
      customer: 'Priya Sharma',
      lensType: 'Single Vision',
      material: 'Polycarbonate',
      coating: 'UV Protection',
      rxLeft: { sph: -1.50, cyl: 0, axis: 0 },
      rxRight: { sph: -1.75, cyl: 0, axis: 0 },
      status: 'quality_check',
      priority: 'high',
      receivedDate: '2024-10-09',
      expectedDate: '2024-10-11',
      assignedTo: 'Quality Station 1'
    },
    {
      id: 'LAB-2024-003',
      orderNumber: 'ORD-001236',
      customer: 'Amit Patel',
      lensType: 'Bifocal',
      material: 'Trivex',
      coating: 'Anti-Fog + Scratch Resistant',
      rxLeft: { sph: +1.50, cyl: -0.75, axis: 180 },
      rxRight: { sph: +1.75, cyl: -0.50, axis: 175 },
      status: 'ready_dispatch',
      priority: 'normal',
      receivedDate: '2024-10-08',
      expectedDate: '2024-10-10',
      completedDate: '2024-10-10',
      assignedTo: 'Packaging Station'
    }
  ]

  const getStatusBadge = (status: string) => {
    const styles = {
      in_production: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
      quality_check: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
      ready_dispatch: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
      dispatched: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
      failed_qc: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
    }
    const labels = {
      in_production: 'In Production',
      quality_check: 'Quality Check',
      ready_dispatch: 'Ready for Dispatch',
      dispatched: 'Dispatched',
      failed_qc: 'Failed QC'
    }
    return <Badge className={styles[status as keyof typeof styles]}>{labels[status as keyof typeof labels]}</Badge>
  }

  const getPriorityBadge = (priority: string) => {
    return priority === 'high' 
      ? <Badge className="bg-red-100 text-red-700">High Priority</Badge>
      : <Badge variant="outline">Normal</Badge>
  }

  const columns = [
    {
      key: 'id',
      header: 'Lab Order',
      sortable: true,
      render: (value: string, row: any) => (
        <div>
          <div className="font-semibold text-white">{value}</div>
          <div className="text-sm text-gray-200">{row.orderNumber}</div>
        </div>
      )
    },
    {
      key: 'customer',
      header: 'Customer',
      sortable: true,
      render: (value: string, row: any) => (
        <div>
          <div className="font-semibold text-white">{value}</div>
          <div className="text-sm text-gray-200">{row.lensType}</div>
        </div>
      )
    },
    {
      key: 'material',
      header: 'Specification',
      sortable: true,
      render: (value: string, row: any) => (
        <div>
          <Badge variant="outline" className="mb-1">{value}</Badge>
          <div className="text-xs text-gray-200">{row.coating}</div>
        </div>
      )
    },
    {
      key: 'receivedDate',
      header: 'Received',
      sortable: true,
      render: (value: string) => (
        <div className="text-sm text-gray-200">{value}</div>
      )
    },
    {
      key: 'expectedDate',
      header: 'Expected',
      sortable: true,
      render: (value: string) => (
        <div className="text-sm font-semibold text-white">{value}</div>
      )
    },
    {
      key: 'assignedTo',
      header: 'Station',
      sortable: true,
      render: (value: string) => (
        <Badge variant="outline">{value}</Badge>
      )
    },
    {
      key: 'priority',
      header: 'Priority',
      sortable: true,
      render: (value: string) => getPriorityBadge(value)
    },
    {
      key: 'status',
      header: 'Status',
      sortable: true,
      render: (value: string) => getStatusBadge(value)
    }
  ]

  const timelineEvents = [
    {
      id: '1',
      type: 'success' as const,
      title: 'Order received in lab',
      description: 'LAB-2024-001 assigned to Station 3',
      timestamp: '2024-10-10 09:00 AM',
      user: 'System',
      icon: 'package' as const
    },
    {
      id: '2',
      type: 'info' as const,
      title: 'Production started',
      description: 'Lens cutting and edging in progress',
      timestamp: '2024-10-10 10:30 AM',
      user: 'Technician A',
      icon: 'clock' as const
    },
    {
      id: '3',
      type: 'success' as const,
      title: 'Coating applied',
      description: 'Blue light + AR coating completed',
      timestamp: '2024-10-10 02:15 PM',
      user: 'Technician B',
      icon: 'check' as const
    },
    {
      id: '4',
      type: 'info' as const,
      title: 'Quality check in progress',
      description: 'Final inspection and measurements',
      timestamp: '2024-10-11 11:00 AM',
      user: 'QC Inspector',
      icon: 'clock' as const
    }
  ]

  
  const handlePlusclassNamew4h4mr2NewLabOrder = () => {
    console.log('<Plus className="w-4 h-4 mr-2" />
                New Lab Order clicked');
    // TODO: Implement <Plus className="w-4 h-4 mr-2" />
                New Lab Order functionality
  };
return (
    <AdminLayout>
      <div className="p-6 bg-gradient-to-br from-blue-50/30 to-purple-50/30 dark:from-blue-900/10 dark:to-purple-900/10 min-h-screen">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4">
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent flex items-center">
                <Microscope className="w-8 h-8 mr-3 text-blue-400" />
                Lab Information Management System
              </h1>
              <p className="text-gray-200 mt-2 text-lg">
                Track lens production, quality control, and lab operations
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Buttonvariant="outline" className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 transition-all duration-200 shadow-md" onClick={handleDownloadclassNamew4h4mr2ExportReport}>
                <Download className="w-4 h-4 mr-2" />
                Export Report
              </Button>
              <ButtonclassName="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl" onClick={handlePlusclassNamew4h4mr2NewLabOrder}>
                <Plus className="w-4 h-4 mr-2" />
                New Lab Order
              </Button>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 shadow-lg border-0">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">In Production</CardTitle>
              <Clock className="h-5 w-5 text-blue-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-400">{stats.inProduction}</div>
              <p className="text-xs text-gray-200 mt-1">Active jobs</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 shadow-lg border-0">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Quality Check</CardTitle>
              <Eye className="h-5 w-5 text-yellow-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-yellow-600">{stats.qualityCheck}</div>
              <p className="text-xs text-gray-200 mt-1">Pass rate: {stats.qualityPassRate}%</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 shadow-lg border-0">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Ready to Ship</CardTitle>
              <CheckCircle className="h-5 w-5 text-green-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-400">{stats.readyForDispatch}</div>
              <p className="text-xs text-gray-200 mt-1">Awaiting dispatch</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 shadow-lg border-0">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Avg Turnaround</CardTitle>
              <Truck className="h-5 w-5 text-purple-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-purple-400">{stats.avgTurnaround} days</div>
              <p className="text-xs text-gray-200 mt-1">Processing time</p>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5 lg:w-auto lg:inline-flex">
            <TabsTrigger value="all">All Orders ({stats.totalOrders})</TabsTrigger>
            <TabsTrigger value="production">Production ({stats.inProduction})</TabsTrigger>
            <TabsTrigger value="qc">Quality Check ({stats.qualityCheck})</TabsTrigger>
            <TabsTrigger value="ready">Ready ({stats.readyForDispatch})</TabsTrigger>
            <TabsTrigger value="tracking">Track Order</TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab}>
            {activeTab !== 'tracking' ? (
              <DataGrid
                columns={columns}
                data={labOrders.filter(order => 
                  activeTab === 'all' || 
                  (activeTab === 'production' && order.status === 'in_production') ||
                  (activeTab === 'qc' && order.status === 'quality_check') ||
                  (activeTab === 'ready' && order.status === 'ready_dispatch')
                )}
                pageSize={10}
                selectable={true}
                exportable={true}
                searchable={true}
                onView={(row) => console.log('View Lab Order:', row)}
                onEdit={(row) => console.log('Edit Lab Order:', row)}
              />
            ) : (
              <Card>
                <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
                  <CardTitle>Order Tracking: LAB-2024-001</CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <Timeline events={timelineEvents} />
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </AdminLayout>
  )
}

            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 shadow-lg border-0">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">In Production</CardTitle>
              <Clock className="h-5 w-5 text-blue-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-400">{stats.inProduction}</div>
              <p className="text-xs text-gray-200 mt-1">Active jobs</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 shadow-lg border-0">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Quality Check</CardTitle>
              <Eye className="h-5 w-5 text-yellow-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-yellow-600">{stats.qualityCheck}</div>
              <p className="text-xs text-gray-200 mt-1">Pass rate: {stats.qualityPassRate}%</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 shadow-lg border-0">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Ready to Ship</CardTitle>
              <CheckCircle className="h-5 w-5 text-green-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-400">{stats.readyForDispatch}</div>
              <p className="text-xs text-gray-200 mt-1">Awaiting dispatch</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 shadow-lg border-0">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Avg Turnaround</CardTitle>
              <Truck className="h-5 w-5 text-purple-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-purple-400">{stats.avgTurnaround} days</div>
              <p className="text-xs text-gray-200 mt-1">Processing time</p>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5 lg:w-auto lg:inline-flex">
            <TabsTrigger value="all">All Orders ({stats.totalOrders})</TabsTrigger>
            <TabsTrigger value="production">Production ({stats.inProduction})</TabsTrigger>
            <TabsTrigger value="qc">Quality Check ({stats.qualityCheck})</TabsTrigger>
            <TabsTrigger value="ready">Ready ({stats.readyForDispatch})</TabsTrigger>
            <TabsTrigger value="tracking">Track Order</TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab}>
            {activeTab !== 'tracking' ? (
              <DataGrid
                columns={columns}
                data={labOrders.filter(order => 
                  activeTab === 'all' || 
                  (activeTab === 'production' && order.status === 'in_production') ||
                  (activeTab === 'qc' && order.status === 'quality_check') ||
                  (activeTab === 'ready' && order.status === 'ready_dispatch')
                )}
                pageSize={10}
                selectable={true}
                exportable={true}
                searchable={true}
                onView={(row) => console.log('View Lab Order:', row)}
                onEdit={(row) => console.log('Edit Lab Order:', row)}
              />
            ) : (
              <Card>
                <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
                  <CardTitle>Order Tracking: LAB-2024-001</CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <Timeline events={timelineEvents} />
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </AdminLayout>
  )
}

              <ButtonclassName="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl" onClick={handlePlusclassNamew4h4mr2NewLabOrder}>
                <Plus className="w-4 h-4 mr-2" />
                New Lab Order
              </Button>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 shadow-lg border-0">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">In Production</CardTitle>
              <Clock className="h-5 w-5 text-blue-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-400">{stats.inProduction}</div>
              <p className="text-xs text-gray-200 mt-1">Active jobs</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 shadow-lg border-0">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Quality Check</CardTitle>
              <Eye className="h-5 w-5 text-yellow-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-yellow-600">{stats.qualityCheck}</div>
              <p className="text-xs text-gray-200 mt-1">Pass rate: {stats.qualityPassRate}%</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 shadow-lg border-0">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Ready to Ship</CardTitle>
              <CheckCircle className="h-5 w-5 text-green-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-400">{stats.readyForDispatch}</div>
              <p className="text-xs text-gray-200 mt-1">Awaiting dispatch</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 shadow-lg border-0">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Avg Turnaround</CardTitle>
              <Truck className="h-5 w-5 text-purple-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-purple-400">{stats.avgTurnaround} days</div>
              <p className="text-xs text-gray-200 mt-1">Processing time</p>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5 lg:w-auto lg:inline-flex">
            <TabsTrigger value="all">All Orders ({stats.totalOrders})</TabsTrigger>
            <TabsTrigger value="production">Production ({stats.inProduction})</TabsTrigger>
            <TabsTrigger value="qc">Quality Check ({stats.qualityCheck})</TabsTrigger>
            <TabsTrigger value="ready">Ready ({stats.readyForDispatch})</TabsTrigger>
            <TabsTrigger value="tracking">Track Order</TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab}>
            {activeTab !== 'tracking' ? (
              <DataGrid
                columns={columns}
                data={labOrders.filter(order => 
                  activeTab === 'all' || 
                  (activeTab === 'production' && order.status === 'in_production') ||
                  (activeTab === 'qc' && order.status === 'quality_check') ||
                  (activeTab === 'ready' && order.status === 'ready_dispatch')
                )}
                pageSize={10}
                selectable={true}
                exportable={true}
                searchable={true}
                onView={(row) => console.log('View Lab Order:', row)}
                onEdit={(row) => console.log('Edit Lab Order:', row)}
              />
            ) : (
              <Card>
                <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
                  <CardTitle>Order Tracking: LAB-2024-001</CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <Timeline events={timelineEvents} />
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </AdminLayout>
  )
}

            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 shadow-lg border-0">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">In Production</CardTitle>
              <Clock className="h-5 w-5 text-blue-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-400">{stats.inProduction}</div>
              <p className="text-xs text-gray-200 mt-1">Active jobs</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 shadow-lg border-0">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Quality Check</CardTitle>
              <Eye className="h-5 w-5 text-yellow-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-yellow-600">{stats.qualityCheck}</div>
              <p className="text-xs text-gray-200 mt-1">Pass rate: {stats.qualityPassRate}%</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 shadow-lg border-0">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Ready to Ship</CardTitle>
              <CheckCircle className="h-5 w-5 text-green-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-400">{stats.readyForDispatch}</div>
              <p className="text-xs text-gray-200 mt-1">Awaiting dispatch</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 shadow-lg border-0">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Avg Turnaround</CardTitle>
              <Truck className="h-5 w-5 text-purple-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-purple-400">{stats.avgTurnaround} days</div>
              <p className="text-xs text-gray-200 mt-1">Processing time</p>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5 lg:w-auto lg:inline-flex">
            <TabsTrigger value="all">All Orders ({stats.totalOrders})</TabsTrigger>
            <TabsTrigger value="production">Production ({stats.inProduction})</TabsTrigger>
            <TabsTrigger value="qc">Quality Check ({stats.qualityCheck})</TabsTrigger>
            <TabsTrigger value="ready">Ready ({stats.readyForDispatch})</TabsTrigger>
            <TabsTrigger value="tracking">Track Order</TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab}>
            {activeTab !== 'tracking' ? (
              <DataGrid
                columns={columns}
                data={labOrders.filter(order => 
                  activeTab === 'all' || 
                  (activeTab === 'production' && order.status === 'in_production') ||
                  (activeTab === 'qc' && order.status === 'quality_check') ||
                  (activeTab === 'ready' && order.status === 'ready_dispatch')
                )}
                pageSize={10}
                selectable={true}
                exportable={true}
                searchable={true}
                onView={(row) => console.log('View Lab Order:', row)}
                onEdit={(row) => console.log('Edit Lab Order:', row)}
              />
            ) : (
              <Card>
                <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
                  <CardTitle>Order Tracking: LAB-2024-001</CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <Timeline events={timelineEvents} />
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </AdminLayout>
  )
}

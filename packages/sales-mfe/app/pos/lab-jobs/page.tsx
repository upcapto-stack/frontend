'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Layout from '@/components/layout/Layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Plus,
  Filter,
  Eye,
  ArrowRight,
} from 'lucide-react'

interface LabJob {
  id: string
  jobNumber: string
  customerName: string
  dueDate: string
  status: 'pending' | 'in_progress' | 'qc_pending' | 'done'
  lensPrescription: {
    od: { sph: string; cyl: string; axis: string }
    os: { sph: string; cyl: string; axis: string }
    add?: string
    pd?: string
  }
  frame: {
    brand: string
    model: string
  }
}

export default function LabJobsDashboard() {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState<'all' | 'pending' | 'in_progress' | 'complete'>('all')

  // Mock data
  const labJobs: LabJob[] = [
    {
      id: '1',
      jobNumber: 'LAB-0012',
      customerName: 'Raj Kumar',
      dueDate: '18/01/2024',
      status: 'pending',
      lensPrescription: {
        od: { sph: '-2.00', cyl: '-0.50', axis: '180°' },
        os: { sph: '-2.50', cyl: '-0.75', axis: '90°' },
        add: '+2.00',
        pd: '64mm',
      },
      frame: { brand: 'Titan', model: 'TT1234' },
    },
    {
      id: '2',
      jobNumber: 'LAB-0010',
      customerName: 'Priya S.',
      dueDate: '17/01/2024',
      status: 'in_progress',
      lensPrescription: {
        od: { sph: '-2.50', cyl: '0.00', axis: '0°' },
        os: { sph: '-2.50', cyl: '0.00', axis: '0°' },
      },
      frame: { brand: 'Oakley', model: 'OO9208' },
    },
    {
      id: '3',
      jobNumber: 'LAB-0008',
      customerName: 'Amit Shah',
      dueDate: '16/01/2024',
      status: 'qc_pending',
      lensPrescription: {
        od: { sph: '-1.75', cyl: '-0.25', axis: '180°' },
        os: { sph: '-1.75', cyl: '-0.25', axis: '180°' },
      },
      frame: { brand: 'Ray-Ban', model: 'RB3025' },
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-500'
      case 'in_progress':
        return 'bg-blue-500'
      case 'qc_pending':
        return 'bg-purple-500'
      case 'done':
        return 'bg-green-500'
      default:
        return 'bg-gray-500'
    }
  }

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'pending':
        return 'Pending'
      case 'in_progress':
        return 'In Progress'
      case 'qc_pending':
        return 'QC Pending'
      case 'done':
        return 'Done'
      default:
        return status
    }
  }

  const filteredJobs = labJobs.filter((job) => {
    if (activeTab === 'all') return true
    if (activeTab === 'pending') return job.status === 'pending'
    if (activeTab === 'in_progress') return job.status === 'in_progress'
    if (activeTab === 'complete') return job.status === 'done'
    return true
  })

  const groupedJobs = {
    pending: filteredJobs.filter((j) => j.status === 'pending'),
    in_progress: filteredJobs.filter((j) => j.status === 'in_progress'),
    qc_pending: filteredJobs.filter((j) => j.status === 'qc_pending'),
    done: filteredJobs.filter((j) => j.status === 'done'),
  }

  return (
    <Layout>
      {/* Header Bar */}
      <div className="bg-gray-800 dark:bg-gray-900 text-white px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="text-lg font-semibold">🔬 Lab Jobs</span>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              className="text-white hover:bg-gray-700"
            >
              <Filter className="h-4 w-4 mr-2" />
              Filter
            </Button>
            <Button
              size="sm"
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              <Plus className="h-4 w-4 mr-2" />
              New Lab Job
            </Button>
          </div>
        </div>
      </div>

      <div className="p-6">
        {/* Filter Tabs */}
        <div className="flex gap-2 mb-6">
          <Button
            variant={activeTab === 'all' ? 'default' : 'outline'}
            onClick={() => setActiveTab('all')}
            className="h-12"
          >
            All ({labJobs.length})
          </Button>
          <Button
            variant={activeTab === 'pending' ? 'default' : 'outline'}
            onClick={() => setActiveTab('pending')}
            className="h-12"
          >
            Pending ({groupedJobs.pending.length})
          </Button>
          <Button
            variant={activeTab === 'in_progress' ? 'default' : 'outline'}
            onClick={() => setActiveTab('in_progress')}
            className="h-12"
          >
            In Progress ({groupedJobs.in_progress.length})
          </Button>
          <Button
            variant={activeTab === 'complete' ? 'default' : 'outline'}
            onClick={() => setActiveTab('complete')}
            className="h-12"
          >
            Complete ({groupedJobs.done.length})
          </Button>
        </div>

        {/* Kanban Board */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Pending Column */}
          <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-lg">Pending</h3>
              <Badge className="bg-yellow-500 text-white">
                {groupedJobs.pending.length}
              </Badge>
            </div>
            <div className="space-y-3">
              {groupedJobs.pending.map((job) => (
                <Card
                  key={job.id}
                  className="cursor-pointer hover:shadow-lg transition-all border-l-4 border-yellow-500"
                  onClick={() => router.push(`/pos/lab-jobs/${job.id}`)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold">{job.jobNumber}</span>
                      <Badge className={getStatusColor(job.status)}>
                        {getStatusLabel(job.status)}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                      Customer: {job.customerName}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                      📅 Due: {job.dueDate}
                    </p>
                    <div className="text-sm space-y-1 mb-3">
                      <p>
                        Lens: {job.lensPrescription.od.sph} /{' '}
                        {job.lensPrescription.os.sph}
                      </p>
                      <p>Frame: {job.frame.brand}</p>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={(e) => {
                          e.stopPropagation()
                          router.push(`/pos/lab-jobs/${job.id}`)
                        }}
                        className="flex-1"
                      >
                        <Eye className="h-3 w-3 mr-1" />
                        View
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={(e) => {
                          e.stopPropagation()
                          router.push(`/pos/lab-jobs/${job.id}`)
                        }}
                      >
                        <ArrowRight className="h-3 w-3" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* In Progress Column */}
          <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-lg">In Progress</h3>
              <Badge className="bg-blue-500 text-white">
                {groupedJobs.in_progress.length}
              </Badge>
            </div>
            <div className="space-y-3">
              {groupedJobs.in_progress.map((job) => (
                <Card
                  key={job.id}
                  className="cursor-pointer hover:shadow-lg transition-all border-l-4 border-blue-500"
                  onClick={() => router.push(`/pos/lab-jobs/${job.id}`)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold">{job.jobNumber}</span>
                      <Badge className={getStatusColor(job.status)}>
                        {getStatusLabel(job.status)}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                      Customer: {job.customerName}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                      📅 Due: {job.dueDate}
                    </p>
                    <div className="text-sm space-y-1 mb-3">
                      <p>
                        Lens: {job.lensPrescription.od.sph} /{' '}
                        {job.lensPrescription.os.sph}
                      </p>
                      <p>Frame: {job.frame.brand}</p>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={(e) => {
                          e.stopPropagation()
                          router.push(`/pos/lab-jobs/${job.id}`)
                        }}
                        className="flex-1"
                      >
                        <Eye className="h-3 w-3 mr-1" />
                        View
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={(e) => {
                          e.stopPropagation()
                          router.push(`/pos/lab-jobs/${job.id}`)
                        }}
                      >
                        <ArrowRight className="h-3 w-3" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* QC Pending Column */}
          <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-lg">QC Pending</h3>
              <Badge className="bg-purple-500 text-white">
                {groupedJobs.qc_pending.length}
              </Badge>
            </div>
            <div className="space-y-3">
              {groupedJobs.qc_pending.map((job) => (
                <Card
                  key={job.id}
                  className="cursor-pointer hover:shadow-lg transition-all border-l-4 border-purple-500"
                  onClick={() => router.push(`/pos/lab-jobs/${job.id}`)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold">{job.jobNumber}</span>
                      <Badge className={getStatusColor(job.status)}>
                        {getStatusLabel(job.status)}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                      Customer: {job.customerName}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                      📅 Due: {job.dueDate}
                    </p>
                    <div className="text-sm space-y-1 mb-3">
                      <p>
                        Lens: {job.lensPrescription.od.sph} /{' '}
                        {job.lensPrescription.os.sph}
                      </p>
                      <p>Frame: {job.frame.brand}</p>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={(e) => {
                          e.stopPropagation()
                          router.push(`/pos/lab-jobs/${job.id}`)
                        }}
                        className="flex-1"
                      >
                        <Eye className="h-3 w-3 mr-1" />
                        View
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={(e) => {
                          e.stopPropagation()
                          router.push(`/pos/lab-jobs/${job.id}`)
                        }}
                      >
                        <ArrowRight className="h-3 w-3" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Done Column */}
          <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-lg">Done</h3>
              <Badge className="bg-green-500 text-white">
                {groupedJobs.done.length}
              </Badge>
            </div>
            <div className="space-y-3">
              {groupedJobs.done.map((job) => (
                <Card
                  key={job.id}
                  className="cursor-pointer hover:shadow-lg transition-all border-l-4 border-green-500"
                  onClick={() => router.push(`/pos/lab-jobs/${job.id}`)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold">{job.jobNumber}</span>
                      <Badge className={getStatusColor(job.status)}>
                        {getStatusLabel(job.status)}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                      Customer: {job.customerName}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                      📅 Due: {job.dueDate}
                    </p>
                    <div className="text-sm space-y-1 mb-3">
                      <p>
                        Lens: {job.lensPrescription.od.sph} /{' '}
                        {job.lensPrescription.os.sph}
                      </p>
                      <p>Frame: {job.frame.brand}</p>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={(e) => {
                          e.stopPropagation()
                          router.push(`/pos/lab-jobs/${job.id}`)
                        }}
                        className="flex-1"
                      >
                        <Eye className="h-3 w-3 mr-1" />
                        View
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={(e) => {
                          e.stopPropagation()
                          router.push(`/pos/lab-jobs/${job.id}`)
                        }}
                      >
                        <ArrowRight className="h-3 w-3" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}











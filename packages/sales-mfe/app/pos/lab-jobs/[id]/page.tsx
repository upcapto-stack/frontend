'use client'

import { useState } from 'react'
import { useRouter, useParams } from 'next/navigation'
import AdminLayout from '@/components/layout/AdminLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import {
  ArrowLeft,
  Edit,
  Printer,
  CheckCircle2,
  Clock,
  Circle,
} from 'lucide-react'

interface StatusStep {
  label: string
  status: 'completed' | 'current' | 'pending'
  icon: JSX.Element
}

export default function LabJobDetailsPage() {
  const router = useRouter()
  const params = useParams()
  const jobId = params.id as string

  const [nextStatus, setNextStatus] = useState('')
  const [qcNotes, setQcNotes] = useState('')

  // Mock data - in real app, fetch from API using jobId
  const labJob = {
    id: jobId,
    jobNumber: 'LAB-0012',
    invoiceNumber: 'INV-0012',
    createdDate: '15/01/2024',
    dueDate: '18/01/2024',
    status: 'qc_pending',
    priority: 'Normal',
    customer: {
      name: 'Raj Kumar',
      phone: '+91 98765 43210',
      address: '123, Main Street, City, State - 123456',
    },
    lensPrescription: {
      od: { sph: '-2.00', cyl: '-0.50', axis: '180°' },
      os: { sph: '-2.50', cyl: '-0.75', axis: '90°' },
      add: '+2.00',
      pd: '64mm',
      segment: '28mm',
    },
    frame: {
      brand: 'Titan',
      model: 'TT1234',
      size: 'Large',
      color: 'Black',
    },
    delivery: {
      type: 'Pickup',
      expectedDate: '18/01/2024',
      status: 'Pending',
    },
    activityLog: [
      { date: '15/01/2024 14:30', action: 'Lab Job Created' },
      { date: '15/01/2024 15:00', action: 'Lens Cutting Started' },
      { date: '16/01/2024 10:00', action: 'Lens Cutting Completed' },
      { date: '16/01/2024 11:00', action: 'Frame Assembly Started' },
      { date: '17/01/2024 14:00', action: 'Frame Assembly Completed' },
      { date: '17/01/2024 15:00', action: 'Sent for QC Check' },
    ],
  }

  const statusSteps: StatusStep[] = [
    {
      label: 'Order Received',
      status: 'completed',
      icon: <CheckCircle2 className="h-5 w-5 text-green-500" />,
    },
    {
      label: 'Lens Cut',
      status: 'completed',
      icon: <CheckCircle2 className="h-5 w-5 text-green-500" />,
    },
    {
      label: 'Frame Assembly',
      status: 'completed',
      icon: <CheckCircle2 className="h-5 w-5 text-green-500" />,
    },
    {
      label: 'QC Check',
      status: 'current',
      icon: <Clock className="h-5 w-5 text-purple-500" />,
    },
    {
      label: 'Delivery Ready',
      status: 'pending',
      icon: <Circle className="h-5 w-5 text-gray-400" />,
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

  const handleUpdateStatus = () => {
    if (!nextStatus) {
      alert('Please select next status')
      return
    }

    console.log('Updating status:', { jobId, nextStatus, qcNotes })
    // TODO: Make API call
    alert('Status updated successfully!')
  }

  return (
    <AdminLayout>
      <div className="min-h-screen bg-[#F9FAFB]">
        {/* Header Bar */}
        <div className="bg-white border-b border-[#E5E7EB] h-16 flex items-center justify-between px-6">
          <div className="flex items-center space-x-4">
            <Button 
              variant="ghost" 
              size="icon"
              onClick={() => router.back()}
              className="h-10 w-10"
            >
              <ArrowLeft className="h-5 w-5 text-[#111827]" />
            </Button>
            <h1 className="text-xl font-semibold text-[#111827]">Lab Job {labJob.jobNumber}</h1>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm">
              <Edit className="h-4 w-4 mr-2" />
              Edit
            </Button>
            <Button variant="outline" size="sm">
              <Printer className="h-4 w-4 mr-2" />
              Print
            </Button>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* Status Timeline */}
          <Card className="bg-white border border-[#E5E7EB] rounded-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                {statusSteps.map((step, index) => (
                  <div key={index} className="flex-1 flex flex-col items-center">
                    <div className="flex items-center w-full">
                      <div className="flex flex-col items-center flex-1">
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-2 ${
                          step.status === 'completed' ? 'bg-green-100' :
                          step.status === 'current' ? 'bg-purple-100' :
                          'bg-gray-100'
                        }`}>
                          {step.icon}
                        </div>
                        <p className="text-xs font-medium text-center">{step.label}</p>
                      </div>
                      {index < statusSteps.length - 1 && (
                        <div className={`flex-1 h-1 mx-2 ${
                          step.status === 'completed' ? 'bg-green-500' : 'bg-gray-300'
                        }`} />
                      )}
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 pt-4 border-t border-[#E5E7EB] flex items-center justify-between">
                <div>
                  <span className="text-sm text-[#6B7280]">Due Date: </span>
                  <span className="text-sm font-semibold text-[#111827]">{labJob.dueDate}</span>
                </div>
                <div>
                  <span className="text-sm text-[#6B7280]">Status: </span>
                  <Badge className={`${getStatusColor(labJob.status)} text-white`}>
                    {getStatusLabel(labJob.status)}
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Job Information - 2 Column Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Left Column - Job Details */}
            <div className="space-y-6">
              {/* Job Details */}
              <Card className="bg-white border border-[#E5E7EB] rounded-lg">
                <CardHeader className="border-b border-[#E5E7EB]">
                  <CardTitle className="text-lg font-semibold text-[#111827]">Job Details</CardTitle>
                </CardHeader>
                <CardContent className="p-6 space-y-3">
                  <div>
                    <p className="text-sm text-[#6B7280]">Job #:</p>
                    <p className="text-sm font-medium text-[#111827]">{labJob.jobNumber}</p>
                  </div>
                  <div>
                    <p className="text-sm text-[#6B7280]">Invoice:</p>
                    <p className="text-sm font-medium text-[#111827]">{labJob.invoiceNumber}</p>
                  </div>
                  <div>
                    <p className="text-sm text-[#6B7280]">Created:</p>
                    <p className="text-sm font-medium text-[#111827]">{labJob.createdDate}</p>
                  </div>
                  <div>
                    <p className="text-sm text-[#6B7280]">Due Date:</p>
                    <p className="text-sm font-medium text-[#111827]">{labJob.dueDate}</p>
                  </div>
                  <div>
                    <p className="text-sm text-[#6B7280]">Priority:</p>
                    <p className="text-sm font-medium text-[#111827]">{labJob.priority}</p>
                  </div>
                </CardContent>
              </Card>

              {/* Lens Specifications */}
              <Card className="bg-white border border-[#E5E7EB] rounded-lg">
                <CardHeader className="border-b border-[#E5E7EB]">
                  <CardTitle className="text-lg font-semibold text-[#111827]">Lens Specifications</CardTitle>
                </CardHeader>
                <CardContent className="p-6 space-y-4">
                  <div>
                    <p className="text-sm font-medium text-[#111827] mb-2">OD (Right):</p>
                    <div className="grid grid-cols-3 gap-2 text-sm">
                      <div>
                        <p className="text-[#6B7280]">SPH:</p>
                        <p className="font-medium">{labJob.lensPrescription.od.sph}</p>
                      </div>
                      <div>
                        <p className="text-[#6B7280]">CYL:</p>
                        <p className="font-medium">{labJob.lensPrescription.od.cyl}</p>
                      </div>
                      <div>
                        <p className="text-[#6B7280]">AXIS:</p>
                        <p className="font-medium">{labJob.lensPrescription.od.axis}</p>
                      </div>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[#111827] mb-2">OS (Left):</p>
                    <div className="grid grid-cols-3 gap-2 text-sm">
                      <div>
                        <p className="text-[#6B7280]">SPH:</p>
                        <p className="font-medium">{labJob.lensPrescription.os.sph}</p>
                      </div>
                      <div>
                        <p className="text-[#6B7280]">CYL:</p>
                        <p className="font-medium">{labJob.lensPrescription.os.cyl}</p>
                      </div>
                      <div>
                        <p className="text-[#6B7280]">AXIS:</p>
                        <p className="font-medium">{labJob.lensPrescription.os.axis}</p>
                      </div>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4 pt-2 border-t border-[#E5E7EB]">
                    <div>
                      <p className="text-sm text-[#6B7280]">ADD Power:</p>
                      <p className="text-sm font-medium">{labJob.lensPrescription.add}</p>
                    </div>
                    <div>
                      <p className="text-sm text-[#6B7280]">PD:</p>
                      <p className="text-sm font-medium">{labJob.lensPrescription.pd}</p>
                    </div>
                    <div>
                      <p className="text-sm text-[#6B7280]">Segment:</p>
                      <p className="text-sm font-medium">{labJob.lensPrescription.segment}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Frame Information */}
              <Card className="bg-white border border-[#E5E7EB] rounded-lg">
                <CardHeader className="border-b border-[#E5E7EB]">
                  <CardTitle className="text-lg font-semibold text-[#111827]">Frame Information</CardTitle>
                </CardHeader>
                <CardContent className="p-6 space-y-3">
                  <div>
                    <p className="text-sm text-[#6B7280]">Brand:</p>
                    <p className="text-sm font-medium text-[#111827]">{labJob.frame.brand}</p>
                  </div>
                  <div>
                    <p className="text-sm text-[#6B7280]">Model:</p>
                    <p className="text-sm font-medium text-[#111827]">{labJob.frame.model}</p>
                  </div>
                  <div>
                    <p className="text-sm text-[#6B7280]">Size:</p>
                    <p className="text-sm font-medium text-[#111827]">{labJob.frame.size}</p>
                  </div>
                  <div>
                    <p className="text-sm text-[#6B7280]">Color:</p>
                    <p className="text-sm font-medium text-[#111827]">{labJob.frame.color}</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right Column - Customer Info & Delivery */}
            <div className="space-y-6">
              {/* Customer Info */}
              <Card className="bg-white border border-[#E5E7EB] rounded-lg">
                <CardHeader className="border-b border-[#E5E7EB]">
                  <CardTitle className="text-lg font-semibold text-[#111827]">Customer Info</CardTitle>
                </CardHeader>
                <CardContent className="p-6 space-y-3">
                  <div>
                    <p className="text-sm font-medium text-[#111827]">👤 {labJob.customer.name}</p>
                  </div>
                  <div>
                    <p className="text-sm text-[#6B7280]">📱 {labJob.customer.phone}</p>
                  </div>
                  <div>
                    <p className="text-sm text-[#6B7280] mb-1">📍 Address:</p>
                    <p className="text-sm text-[#111827]">{labJob.customer.address}</p>
                  </div>
                  <Button variant="outline" className="w-full mt-4">
                    View Profile
                  </Button>
                </CardContent>
              </Card>

              {/* Delivery Info */}
              <Card className="bg-white border border-[#E5E7EB] rounded-lg">
                <CardHeader className="border-b border-[#E5E7EB]">
                  <CardTitle className="text-lg font-semibold text-[#111827]">Delivery Info</CardTitle>
                </CardHeader>
                <CardContent className="p-6 space-y-3">
                  <div>
                    <p className="text-sm text-[#6B7280]">Type:</p>
                    <p className="text-sm font-medium text-[#111827]">{labJob.delivery.type}</p>
                  </div>
                  <div>
                    <p className="text-sm text-[#6B7280]">Expected:</p>
                    <p className="text-sm font-medium text-[#111827]">{labJob.delivery.expectedDate}</p>
                  </div>
                  <div>
                    <p className="text-sm text-[#6B7280]">Status:</p>
                    <Badge className="bg-yellow-500 text-white">{labJob.delivery.status}</Badge>
                  </div>
                  <Button variant="outline" className="w-full mt-4">
                    Update Delivery
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Workflow Status Updates */}
          <Card className="bg-white border border-[#E5E7EB] rounded-lg">
            <CardHeader className="border-b border-[#E5E7EB]">
              <CardTitle className="text-lg font-semibold text-[#111827]">Update Status</CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              <div>
                <p className="text-sm font-medium text-[#111827] mb-2">Current Status: {getStatusLabel(labJob.status)}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-[#111827] mb-2">
                  Next Status:
                </label>
                <select
                  value={nextStatus}
                  onChange={(e) => setNextStatus(e.target.value)}
                  className="w-full h-10 px-3 border border-[#E5E7EB] rounded-lg bg-white"
                >
                  <option value="">Select Status</option>
                  <option value="delivery_ready">Delivery Ready</option>
                  <option value="needs_revision">Needs Revision</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-[#111827] mb-2">
                  Quality Check Notes:
                </label>
                <Textarea
                  value={qcNotes}
                  onChange={(e) => setQcNotes(e.target.value)}
                  placeholder="Enter QC notes..."
                  className="min-h-[100px] border border-[#E5E7EB]"
                />
              </div>
              <div className="flex space-x-3">
                <Button variant="outline" onClick={() => router.back()} className="flex-1">
                  Cancel
                </Button>
                <Button onClick={handleUpdateStatus} className="flex-1 bg-[#2563EB] text-white">
                  Update Status
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Activity Log */}
          <Card className="bg-white border border-[#E5E7EB] rounded-lg">
            <CardHeader className="border-b border-[#E5E7EB]">
              <CardTitle className="text-lg font-semibold text-[#111827]">Activity Log</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-3">
                {labJob.activityLog.map((activity, index) => (
                  <div key={index} className="flex items-start space-x-3 pb-3 border-b border-[#E5E7EB] last:border-0">
                    <span className="text-sm text-[#6B7280]">📅</span>
                    <div>
                      <p className="text-sm font-medium text-[#111827]">{activity.date}</p>
                      <p className="text-sm text-[#6B7280]">{activity.action}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  )
}










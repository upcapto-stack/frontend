'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '@/components/layout/AdminLayout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { FileText, Plus, Search, Eye, Edit, Download, Calendar, User, Clock, AlertCircle, CheckCircle, TrendingUp } from 'lucide-react'

export default function PrescriptionManagement() {
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState('')
  const [activeTab, setActiveTab] = useState('all')

  // Demo data
  const [prescriptions] = useState([
    {
      id: '1',
      prescriptionNumber: 'RX-2024-001',
      patientName: 'Ramesh Kumar',
      patientId: 'P001',
      doctorName: 'Dr. Rajesh Kumar',
      date: '2024-01-15',
      status: 'fulfilled',
      type: 'Eyeglasses',
      orderValue: 4500,
      rightEye: { sph: '-2.50', cyl: '-0.75', axis: '180', add: '+2.00' },
      leftEye: { sph: '-2.25', cyl: '-0.50', axis: '175', add: '+2.00' }
    },
    {
      id: '2',
      prescriptionNumber: 'RX-2024-002',
      patientName: 'Priya Sharma',
      patientId: 'P002',
      doctorName: 'Dr. Priya Sharma',
      date: '2024-01-20',
      status: 'pending',
      type: 'Contact Lenses',
      orderValue: 3200,
      rightEye: { sph: '-1.75', cyl: '-0.50', axis: '90', add: '0.00' },
      leftEye: { sph: '-1.50', cyl: '-0.25', axis: '85', add: '0.00' }
    },
    {
      id: '3',
      prescriptionNumber: 'RX-2024-003',
      patientName: 'Amit Patel',
      patientId: 'P003',
      doctorName: 'Dr. Amit Patel',
      date: '2024-01-22',
      status: 'in-process',
      type: 'Eyeglasses',
      orderValue: 6800,
      rightEye: { sph: '-3.00', cyl: '-1.00', axis: '170', add: '+1.50' },
      leftEye: { sph: '-2.75', cyl: '-0.75', axis: '165', add: '+1.50' }
    },
    {
      id: '4',
      prescriptionNumber: 'RX-2024-004',
      patientName: 'Sneha Reddy',
      patientId: 'P004',
      doctorName: 'Dr. Sneha Reddy',
      date: '2024-01-18',
      status: 'fulfilled',
      type: 'Eyeglasses',
      orderValue: 5200,
      rightEye: { sph: '-1.25', cyl: '-0.25', axis: '180', add: '+1.75' },
      leftEye: { sph: '-1.00', cyl: '-0.25', axis: '175', add: '+1.75' }
    },
    {
      id: '5',
      prescriptionNumber: 'RX-2024-005',
      patientName: 'Vikram Singh',
      patientId: 'P005',
      doctorName: 'Dr. Rajesh Kumar',
      date: '2024-01-12',
      status: 'pending',
      type: 'Progressive Lenses',
      orderValue: 12500,
      rightEye: { sph: '-4.00', cyl: '-1.50', axis: '180', add: '+2.50' },
      leftEye: { sph: '-3.75', cyl: '-1.25', axis: '175', add: '+2.50' }
    }
  ])

  const filteredPrescriptions = prescriptions.filter(prescription => {
    const matchesSearch = 
      prescription.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      prescription.prescriptionNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      prescription.patientId.toLowerCase().includes(searchTerm.toLowerCase())
    
    if (activeTab === 'all') return matchesSearch
    if (activeTab === 'pending') return matchesSearch && prescription.status === 'pending'
    if (activeTab === 'in-process') return matchesSearch && prescription.status === 'in-process'
    if (activeTab === 'fulfilled') return matchesSearch && prescription.status === 'fulfilled'
    return matchesSearch
  })

  const stats = {
    total: prescriptions.length,
    pending: prescriptions.filter(p => p.status === 'pending').length,
    inProcess: prescriptions.filter(p => p.status === 'in-process').length,
    fulfilled: prescriptions.filter(p => p.status === 'fulfilled').length,
    totalValue: prescriptions.reduce((sum, p) => sum + p.orderValue, 0)
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-200">Pending</Badge>
      case 'in-process':
        return <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">In Process</Badge>
      case 'fulfilled':
        return <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">Fulfilled</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  return (
    <AdminLayout>
      <div className="p-3 sm:p-4 md:p-6 lg:p-8 min-h-screen w-full">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
            <div className="min-w-0 flex-1">
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                <FileText className="h-6 w-6 sm:h-8 sm:w-8 text-violet-600 dark:text-violet-400" />
                Prescription Management
              </h1>
              <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 mt-1 sm:mt-2">
                Manage prescriptions, orders, and fulfillment
              </p>
            </div>
            <div className="flex gap-2">
              <Button
                onClick={() => router.push('/prescriptions/new')}
                variant="outline"
              >
                <FileText className="h-4 w-4 mr-2" />
                View All
              </Button>
              <Button
                onClick={() => router.push('/sales/prescriptions/new')}
                className="bg-violet-600 hover:bg-violet-700 text-white"
              >
                <Plus className="h-4 w-4 mr-2" />
                New Prescription
              </Button>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4 mb-4 sm:mb-6">
          <Card>
            <CardContent className="p-4 sm:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Total Prescriptions</p>
                  <p className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mt-2">{stats.total}</p>
                </div>
                <FileText className="h-8 w-8 sm:h-10 sm:w-10 text-violet-500 dark:text-violet-400" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 sm:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Pending</p>
                  <p className="text-2xl sm:text-3xl font-bold text-yellow-600 dark:text-yellow-400 mt-2">{stats.pending}</p>
                </div>
                <AlertCircle className="h-8 w-8 sm:h-10 sm:w-10 text-yellow-500 dark:text-yellow-400" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 sm:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">In Process</p>
                  <p className="text-2xl sm:text-3xl font-bold text-blue-600 dark:text-blue-400 mt-2">{stats.inProcess}</p>
                </div>
                <Clock className="h-8 w-8 sm:h-10 sm:w-10 text-blue-500 dark:text-blue-400" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 sm:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Fulfilled</p>
                  <p className="text-2xl sm:text-3xl font-bold text-green-600 dark:text-green-400 mt-2">{stats.fulfilled}</p>
                </div>
                <CheckCircle className="h-8 w-8 sm:h-10 sm:w-10 text-green-500 dark:text-green-400" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 sm:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Total Value</p>
                  <p className="text-xl sm:text-2xl font-bold text-purple-600 dark:text-purple-400 mt-2">
                    ₹{(stats.totalValue / 1000).toFixed(1)}K
                  </p>
                </div>
                <TrendingUp className="h-8 w-8 sm:h-10 sm:w-10 text-purple-500 dark:text-purple-400" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Search */}
        <div className="mb-4 sm:mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search by prescription number, patient name, or ID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 w-full"
            />
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-4 sm:mb-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="all">All ({stats.total})</TabsTrigger>
            <TabsTrigger value="pending">Pending ({stats.pending})</TabsTrigger>
            <TabsTrigger value="in-process">In Process ({stats.inProcess})</TabsTrigger>
            <TabsTrigger value="fulfilled">Fulfilled ({stats.fulfilled})</TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab} className="mt-4">
            <div className="space-y-4">
              {filteredPrescriptions.map((prescription) => (
                <Card key={prescription.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2 flex-wrap">
                          <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                            {prescription.prescriptionNumber}
                          </CardTitle>
                          {getStatusBadge(prescription.status)}
                          <Badge variant="outline">{prescription.type}</Badge>
                        </div>
                        <div className="flex flex-wrap gap-4 text-sm text-gray-600 dark:text-gray-400 mb-2">
                          <span className="flex items-center gap-1">
                            <User className="h-4 w-4" />
                            {prescription.patientName} ({prescription.patientId})
                          </span>
                          <span className="flex items-center gap-1">
                            <User className="h-4 w-4" />
                            {prescription.doctorName}
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            {new Date(prescription.date).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <div className="text-right">
                          <p className="text-xs text-gray-500 dark:text-gray-400">Order Value</p>
                          <p className="text-lg font-bold text-gray-900 dark:text-white">₹{prescription.orderValue.toLocaleString()}</p>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="ghost" size="sm" onClick={() => router.push(`/sales/prescriptions/${prescription.id}`)}>
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Download className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-semibold text-sm text-gray-700 dark:text-gray-300 mb-2">Right Eye</h4>
                        <div className="space-y-1 text-sm">
                          <div className="flex justify-between">
                            <span className="text-gray-600 dark:text-gray-400">SPH:</span>
                            <span className="font-semibold">{prescription.rightEye.sph}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600 dark:text-gray-400">CYL:</span>
                            <span className="font-semibold">{prescription.rightEye.cyl}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600 dark:text-gray-400">AXIS:</span>
                            <span className="font-semibold">{prescription.rightEye.axis}</span>
                          </div>
                          {prescription.rightEye.add !== '0.00' && (
                            <div className="flex justify-between">
                              <span className="text-gray-600 dark:text-gray-400">ADD:</span>
                              <span className="font-semibold">{prescription.rightEye.add}</span>
                            </div>
                          )}
                        </div>
                      </div>
                      <div>
                        <h4 className="font-semibold text-sm text-gray-700 dark:text-gray-300 mb-2">Left Eye</h4>
                        <div className="space-y-1 text-sm">
                          <div className="flex justify-between">
                            <span className="text-gray-600 dark:text-gray-400">SPH:</span>
                            <span className="font-semibold">{prescription.leftEye.sph}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600 dark:text-gray-400">CYL:</span>
                            <span className="font-semibold">{prescription.leftEye.cyl}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600 dark:text-gray-400">AXIS:</span>
                            <span className="font-semibold">{prescription.leftEye.axis}</span>
                          </div>
                          {prescription.leftEye.add !== '0.00' && (
                            <div className="flex justify-between">
                              <span className="text-gray-600 dark:text-gray-400">ADD:</span>
                              <span className="font-semibold">{prescription.leftEye.add}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {filteredPrescriptions.length === 0 && (
              <Card className="text-center py-12">
                <CardContent>
                  <FileText className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600 dark:text-gray-400">No prescriptions found</p>
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </AdminLayout>
  )
}



'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, ArrowRightLeft, CheckCircle, Clock, XCircle, Eye, Edit, Trash2, Users, Building, Calendar, FileText } from 'lucide-react'
import Link from 'next/link'

export default function TransferManagementPage() {
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    employee: '',
    fromStore: '',
    toStore: '',
    transferDate: '',
    reason: ''
  })

  const [errors, setErrors] = useState<Record<string, string>>({})

  const employees = [
    { id: 'EMP001', name: 'John Doe', currentStore: 'Store A - Mumbai' },
    { id: 'EMP002', name: 'Jane Smith', currentStore: 'Store B - Delhi' },
    { id: 'EMP003', name: 'Bob Wilson', currentStore: 'Store A - Mumbai' },
    { id: 'EMP004', name: 'Alice M.', currentStore: 'Store C - Bangalore' },
    { id: 'EMP005', name: 'Mike R.', currentStore: 'Store B - Delhi' }
  ]

  const stores = [
    'Store A - Mumbai',
    'Store B - Delhi', 
    'Store C - Bangalore',
    'Store D - Chennai',
    'Store E - Kolkata'
  ]

  const transferStats = [
    { title: 'Pending', value: '12', color: 'text-yellow-600', bgColor: 'bg-yellow-100 dark:bg-yellow-900/20' },
    { title: 'Approved', value: '8', color: 'text-green-600', bgColor: 'bg-green-100 dark:bg-green-900/20' },
    { title: 'Rejected', value: '3', color: 'text-red-600', bgColor: 'bg-red-100 dark:bg-red-900/20' },
    { title: 'Completed', value: '45', color: 'text-blue-600', bgColor: 'bg-blue-100 dark:bg-blue-900/20' }
  ]

  const transferRequests = [
    {
      id: 'TR-001',
      employee: 'John Doe',
      fromStore: 'Store A',
      toStore: 'Store B',
      status: 'Pending',
      date: '2024-01-15',
      reason: 'Better growth opportunities'
    },
    {
      id: 'TR-002',
      employee: 'Jane Smith',
      fromStore: 'Store B',
      toStore: 'Store C',
      status: 'Approved',
      date: '2024-01-14',
      reason: 'Personal relocation'
    },
    {
      id: 'TR-003',
      employee: 'Bob Wilson',
      fromStore: 'Store A',
      toStore: 'Store C',
      status: 'Rejected',
      date: '2024-01-13',
      reason: 'Career advancement'
    },
    {
      id: 'TR-004',
      employee: 'Alice M.',
      fromStore: 'Store C',
      toStore: 'Store A',
      status: 'Pending',
      date: '2024-01-12',
      reason: 'Family reasons'
    },
    {
      id: 'TR-005',
      employee: 'Mike R.',
      fromStore: 'Store B',
      toStore: 'Store A',
      status: 'Approved',
      date: '2024-01-11',
      reason: 'Better work environment'
    }
  ]

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Pending':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Pending</Badge>
      case 'Approved':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Approved</Badge>
      case 'Rejected':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Rejected</Badge>
      case 'Completed':
        return <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">Completed</Badge>
      default:
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200">{status}</Badge>
    }
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }))
    }
  }

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.employee) newErrors.employee = 'Employee is required'
    if (!formData.fromStore) newErrors.fromStore = 'From store is required'
    if (!formData.toStore) newErrors.toStore = 'To store is required'
    if (!formData.transferDate) newErrors.transferDate = 'Transfer date is required'
    if (!formData.reason) newErrors.reason = 'Reason is required'

    if (formData.fromStore === formData.toStore) {
      newErrors.toStore = 'To store must be different from from store'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }

    setIsLoading(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 2000))
      console.log('Transfer request:', formData)
      // Reset form
      setFormData({
        employee: '',
        fromStore: '',
        toStore: '',
        transferDate: '',
        reason: ''
      })
    } catch (error) {
      console.error('Error submitting transfer request:', error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-teal-50 to-slate-50 dark:from-slate-900 dark:via-blue-900 dark:to-teal-900 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <Link href="/">
              <Button variant="outline" className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95">
                <ArrowLeft className="w-4 h-4" />
                <span>Back to HR Dashboard</span>
              </Button>
            </Link>
            <div className="flex items-center space-x-3">
              <ArrowRightLeft className="h-8 w-8 text-blue-600" />
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                🔄 Transfer Management
              </h1>
            </div>
            <div className="w-32"></div> {/* Spacer for centering */}
          </div>
          <p className="text-gray-600 dark:text-gray-300 text-center">
            Manage employee transfers and approval workflows
          </p>
        </div>

        {/* Transfer Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {transferStats.map((stat, index) => (
            <Card key={index} className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-300">
                  {stat.title}
                </CardTitle>
                <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                  <ArrowRightLeft className={`h-4 w-4 ${stat.color}`} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{stat.value}</div>
                <Button variant="outline" size="sm" className={`text-xs ${stat.color} border-current hover:bg-current/10 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105`}>
                  View All
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* New Transfer Request Form */}
        <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg mb-8 transform hover:scale-105 transition-all duration-300 hover:shadow-xl">
          <CardHeader>
            <CardTitle className="text-xl font-bold text-gray-900 dark:text-white">
              📝 New Transfer Request
            </CardTitle>
            <CardDescription className="text-gray-600 dark:text-gray-300">
              Create a new employee transfer request
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="transform hover:scale-105 transition-all duration-300">
                  <Label htmlFor="employee" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Employee
                  </Label>
                  <Select value={formData.employee} onValueChange={(value) => handleInputChange('employee', value)}>
                    <SelectTrigger className="mt-1 h-12 text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105">
                      <SelectValue placeholder="Select employee" />
                    </SelectTrigger>
                    <SelectContent>
                      {employees.map((emp) => (
                        <SelectItem key={emp.id} value={emp.id}>
                          {emp.name} - {emp.currentStore}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.employee && <p className="text-red-500 text-sm mt-1">{errors.employee}</p>}
                </div>

                <div className="transform hover:scale-105 transition-all duration-300">
                  <Label htmlFor="fromStore" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    From Store
                  </Label>
                  <Select value={formData.fromStore} onValueChange={(value) => handleInputChange('fromStore', value)}>
                    <SelectTrigger className="mt-1 h-12 text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105">
                      <SelectValue placeholder="Select from store" />
                    </SelectTrigger>
                    <SelectContent>
                      {stores.map((store) => (
                        <SelectItem key={store} value={store}>
                          {store}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.fromStore && <p className="text-red-500 text-sm mt-1">{errors.fromStore}</p>}
                </div>

                <div className="transform hover:scale-105 transition-all duration-300">
                  <Label htmlFor="toStore" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    To Store
                  </Label>
                  <Select value={formData.toStore} onValueChange={(value) => handleInputChange('toStore', value)}>
                    <SelectTrigger className="mt-1 h-12 text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105">
                      <SelectValue placeholder="Select to store" />
                    </SelectTrigger>
                    <SelectContent>
                      {stores.map((store) => (
                        <SelectItem key={store} value={store}>
                          {store}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.toStore && <p className="text-red-500 text-sm mt-1">{errors.toStore}</p>}
                </div>

                <div className="transform hover:scale-105 transition-all duration-300">
                  <Label htmlFor="transferDate" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Transfer Date
                  </Label>
                  <Input
                    id="transferDate"
                    type="date"
                    value={formData.transferDate}
                    onChange={(e) => handleInputChange('transferDate', e.target.value)}
                    className="mt-1 h-12 text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105"
                  />
                  {errors.transferDate && <p className="text-red-500 text-sm mt-1">{errors.transferDate}</p>}
                </div>
              </div>

              <div className="transform hover:scale-105 transition-all duration-300">
                <Label htmlFor="reason" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Reason
                </Label>
                <Textarea
                  id="reason"
                  value={formData.reason}
                  onChange={(e) => handleInputChange('reason', e.target.value)}
                  placeholder="Enter reason for transfer"
                  className="mt-1 min-h-[100px] text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105"
                />
                {errors.reason && <p className="text-red-500 text-sm mt-1">{errors.reason}</p>}
              </div>

              <div className="text-center">
                <Button
                  type="submit"
                  disabled={isLoading}
                  className="bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 active:scale-95 px-8 py-3"
                >
                  {isLoading ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Submitting Request...
                    </>
                  ) : (
                    <>
                      <ArrowRightLeft className="h-4 w-4 mr-2" />
                      Submit Transfer Request
                    </>
                  )}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Transfer Requests Table */}
        <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg mb-8 transform hover:scale-105 transition-all duration-300 hover:shadow-xl">
          <CardHeader>
            <CardTitle className="text-xl font-bold text-gray-900 dark:text-white">
              📋 Transfer Requests Table
            </CardTitle>
            <CardDescription className="text-gray-600 dark:text-gray-300">
              Manage and track all transfer requests
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200 dark:border-gray-700">
                    <th className="text-left py-3 px-4 font-semibold text-gray-700 dark:text-gray-300">Request ID</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700 dark:text-gray-300">Employee</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700 dark:text-gray-300">From Store</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700 dark:text-gray-300">To Store</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700 dark:text-gray-300">Status</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700 dark:text-gray-300">Date</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700 dark:text-gray-300">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {transferRequests.map((request) => (
                    <tr key={request.id} className="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50 transform hover:scale-105 transition-all duration-300">
                      <td className="py-4 px-4">
                        <span className="font-medium text-gray-700 dark:text-gray-300">{request.id}</span>
                      </td>
                      <td className="py-4 px-4">
                        <span className="text-gray-900 dark:text-white">{request.employee}</span>
                      </td>
                      <td className="py-4 px-4">
                        <span className="text-gray-600 dark:text-gray-400">{request.fromStore}</span>
                      </td>
                      <td className="py-4 px-4">
                        <span className="text-gray-600 dark:text-gray-400">{request.toStore}</span>
                      </td>
                      <td className="py-4 px-4">
                        {getStatusBadge(request.status)}
                      </td>
                      <td className="py-4 px-4">
                        <span className="text-gray-600 dark:text-gray-400">{request.date}</span>
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex space-x-2">
                          {request.status === 'Pending' && (
                            <Button variant="outline" size="sm" className="text-green-600 hover:text-green-700 hover:bg-green-50 dark:hover:bg-green-900/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95">
                              <CheckCircle className="h-4 w-4" />
                            </Button>
                          )}
                          <Button variant="outline" size="sm" className="shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95">
                            <Eye className="h-4 w-4" />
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

        {/* Transfer Approval Workflow */}
        <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg transform hover:scale-105 transition-all duration-300 hover:shadow-xl">
          <CardHeader>
            <CardTitle className="text-xl font-bold text-gray-900 dark:text-white">
              ⚙️ Transfer Approval Workflow
            </CardTitle>
            <CardDescription className="text-gray-600 dark:text-gray-300">
              Multi-step approval process for transfer requests
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center space-x-4 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg transform hover:scale-105 transition-all duration-300">
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold">1</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white">Manager Approval</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Store Manager reviews and approves the transfer request</p>
                </div>
              </div>

              <div className="flex items-center space-x-4 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg transform hover:scale-105 transition-all duration-300">
                <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold">2</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white">HR Approval</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">HR Manager validates the transfer and checks compliance</p>
                </div>
              </div>

              <div className="flex items-center space-x-4 p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg transform hover:scale-105 transition-all duration-300">
                <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold">3</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white">Admin Approval</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">System Administrator gives final approval</p>
                </div>
              </div>

              <div className="flex items-center space-x-4 p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg transform hover:scale-105 transition-all duration-300">
                <div className="w-8 h-8 bg-orange-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold">4</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white">Transfer Execution</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Automatic transfer execution and notification</p>
                </div>
              </div>
            </div>

            <div className="text-center mt-6">
              <Button className="bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 active:scale-95 px-8 py-3">
                <FileText className="h-4 w-4 mr-2" />
                View Workflow Details
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
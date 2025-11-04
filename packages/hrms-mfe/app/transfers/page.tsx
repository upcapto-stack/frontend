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
              <Button variant="outline" className="flex items-center space-x-2">
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </Button>
            </Link>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Transfer Management</h1>
            <div></div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          {transferStats.map((stat, index) => (
            <Card key={index} className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{stat.title}</p>
                    <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Transfer Request Form */}
        <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
          <CardHeader>
            <CardTitle className="text-xl font-bold text-gray-900 dark:text-white">Request Transfer</CardTitle>
            <CardDescription className="text-gray-600 dark:text-gray-300">Create a new employee transfer request</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="employee">Employee *</Label>
                  <Select value={formData.employee} onValueChange={(value) => handleInputChange('employee', value)}>
                    <SelectTrigger>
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
                  {errors.employee && <p className="text-sm text-red-600">{errors.employee}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="fromStore">From Store *</Label>
                  <Select value={formData.fromStore} onValueChange={(value) => handleInputChange('fromStore', value)}>
                    <SelectTrigger>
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
                  {errors.fromStore && <p className="text-sm text-red-600">{errors.fromStore}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="toStore">To Store *</Label>
                  <Select value={formData.toStore} onValueChange={(value) => handleInputChange('toStore', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select to store" />
                    </SelectTrigger>
                    <SelectContent>
                      {stores.filter(store => store !== formData.fromStore).map((store) => (
                        <SelectItem key={store} value={store}>
                          {store}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.toStore && <p className="text-sm text-red-600">{errors.toStore}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="transferDate">Transfer Date *</Label>
                  <Input
                    id="transferDate"
                    type="date"
                    value={formData.transferDate}
                    onChange={(e) => handleInputChange('transferDate', e.target.value)}
                    className={errors.transferDate ? 'border-red-500' : ''}
                  />
                  {errors.transferDate && <p className="text-sm text-red-600">{errors.transferDate}</p>}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="reason">Reason *</Label>
                <Textarea
                  id="reason"
                  value={formData.reason}
                  onChange={(e) => handleInputChange('reason', e.target.value)}
                  placeholder="Enter transfer reason..."
                  rows={4}
                  className={errors.reason ? 'border-red-500' : ''}
                />
                {errors.reason && <p className="text-sm text-red-600">{errors.reason}</p>}
              </div>

              <Button
                type="submit"
                disabled={isLoading}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white"
              >
                {isLoading ? 'Submitting...' : 'Submit Transfer Request'}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Transfer Requests List */}
        <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
          <CardHeader>
            <CardTitle className="text-xl font-bold text-gray-900 dark:text-white">Transfer Requests</CardTitle>
            <CardDescription className="text-gray-600 dark:text-gray-300">List of all transfer requests</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {transferRequests.map((request) => (
                <div key={request.id} className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="font-semibold text-gray-900 dark:text-white">{request.employee}</h3>
                        {getStatusBadge(request.status)}
                      </div>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-600 dark:text-gray-400">
                        <div>
                          <span className="font-medium">From:</span> {request.fromStore}
                        </div>
                        <div>
                          <span className="font-medium">To:</span> {request.toStore}
                        </div>
                        <div>
                          <span className="font-medium">Date:</span> {request.date}
                        </div>
                        <div>
                          <span className="font-medium">Reason:</span> {request.reason}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Button variant="outline" size="sm">
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button variant="outline" size="sm">
                        <Edit className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
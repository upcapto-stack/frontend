'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { Checkbox } from '@/components/ui/checkbox'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { ArrowLeft, FileText, Download, Mail, Edit, Trash2, Eye, Plus, Users, Calendar, CheckCircle, Clock, XCircle, AlertCircle, Loader2 } from 'lucide-react'
import Link from 'next/link'
import { apiClient } from '@etelios/shared'

function getErrorMessage(err: unknown): string {
  if (err instanceof Error) return err.message
  if (err && typeof err === 'object' && 'message' in err) return String((err as { message: unknown }).message)
  return String(err)
}
import { safeFetch } from '@/lib/api-utils'
import { toDeptValue } from '@/lib/dept-utils'
import { fetchHrEmployeesResponse, fetchLetterPreview, fetchLettersList } from '@/core/api'


interface Letter {
  id: string
  letterId: string
  type: string
  employeeId: string
  employeeName: string
  date: string
  status: string
  createdAt: string
  updatedAt: string
}

interface Employee {
  id: string
  employeeId: string
  fullName: string
  email: string
  department: string
}

export default function HRLettersPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [letters, setLetters] = useState<Letter[]>([])
  const [employees, setEmployees] = useState<Employee[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedLetters, setSelectedLetters] = useState<string[]>([])
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [formData, setFormData] = useState({
    letterType: '',
    employeeId: '',
    date: '',
    additionalInfo: ''
  })
  const [errors, setErrors] = useState<Record<string, string>>({})

  const letterTemplates = [
    { id: 'APPOINTMENT', name: 'Appointment Letter', icon: '📄', color: 'bg-blue-100 dark:bg-blue-900/20' },
    { id: 'TRANSFER', name: 'Transfer Letter', icon: '🔄', color: 'bg-green-100 dark:bg-green-900/20' },
    { id: 'PROMOTION', name: 'Promotion Letter', icon: '⬆️', color: 'bg-purple-100 dark:bg-purple-900/20' },
    { id: 'TERMINATION', name: 'Termination Letter', icon: '❌', color: 'bg-red-100 dark:bg-red-900/20' },
    { id: 'EXPERIENCE', name: 'Experience Certificate', icon: '🏆', color: 'bg-yellow-100 dark:bg-yellow-900/20' },
    { id: 'SALARY', name: 'Salary Certificate', icon: '💰', color: 'bg-orange-100 dark:bg-orange-900/20' },
    { id: 'LEAVE', name: 'Leave Letter', icon: '🏖️', color: 'bg-teal-100 dark:bg-teal-900/20' },
    { id: 'WARNING', name: 'Warning Letter', icon: '⚠️', color: 'bg-pink-100 dark:bg-pink-900/20' }
  ]

  const letterTypes = [
    { value: 'APPOINTMENT', label: 'Appointment Letter' },
    { value: 'TRANSFER', label: 'Transfer Letter' },
    { value: 'PROMOTION', label: 'Promotion Letter' },
    { value: 'TERMINATION', label: 'Termination Letter' },
    { value: 'EXPERIENCE', label: 'Experience Certificate' },
    { value: 'SALARY', label: 'Salary Certificate' },
    { value: 'LEAVE', label: 'Leave Letter' },
    { value: 'WARNING', label: 'Warning Letter' }
  ]

  // Fetch letters
  useEffect(() => {
    const fetchLetters = async () => {
      try {
        setLoading(true)
        const result = await safeFetch<Letter[]>('/api/letters')
        if (result.success && result.data) {
          setLetters(Array.isArray(result.data) ? result.data : [])
        } else {
          setLetters([])
        }
      } catch (error) {
        console.error('Error fetching letters:', error)
        setLetters([])
      } finally {
        setLoading(false)
      }
    }

    fetchLetters()
  }, [])

  // Fetch employees
  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const response = ({ data: await fetchHrEmployeesResponse({ limit: 100 } as any) } as any)
        const result = { success: true, data: response.data } as import('@/lib/api-utils').ApiResponse
        if (result.success && result.data) {
          const empData = Array.isArray(result.data) ? result.data : (result.data as any)?.data || []
          setEmployees(empData)
        }
      } catch (error) {
        console.error('Error fetching employees:', error)
      }
    }

    fetchEmployees()
  }, [])

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }))
    }
  }

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.letterType) newErrors.letterType = 'Letter type is required'
    if (!formData.employeeId) newErrors.employeeId = 'Employee is required'
    if (!formData.date) newErrors.date = 'Date is required'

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
      const selectedEmployee = employees.find(emp => emp.id === formData.employeeId || emp.employeeId === formData.employeeId)
      
      const response = await apiClient.post('/api/letters', {
        type: formData.letterType,
        employeeId: formData.employeeId,
        employeeName: selectedEmployee?.fullName || '',
        date: formData.date,
        additionalInfo: formData.additionalInfo
      })
      const result = { success: true, data: response.data } as import('@/lib/api-utils').ApiResponse

      if (result.success) {
        // Reset form and close dialog
        setFormData({
          letterType: '',
          employeeId: '',
          date: '',
          additionalInfo: ''
        })
        setIsCreateDialogOpen(false)
        setErrors({})
        
        // Refresh letters list
        const lettersResponse = ({ data: await fetchLettersList() } as any)
        const lettersResult = { success: true, data: lettersResponse.data } as import('@/lib/api-utils').ApiResponse
        if (lettersResult.success && lettersResult.data) {
          setLetters(Array.isArray(lettersResult.data) ? lettersResult.data : [])
        }
      } else {
        alert(result.error || 'Failed to create letter')
      }
    } catch (error) {
      console.error('Error creating letter:', error)
      alert('An error occurred while creating the letter')
    } finally {
      setIsLoading(false)
    }
  }

  const handleSelectLetter = (letterId: string) => {
    if (selectedLetters.includes(letterId)) {
      setSelectedLetters(selectedLetters.filter(id => id !== letterId))
    } else {
      setSelectedLetters([...selectedLetters, letterId])
    }
  }

  const handleSelectAll = () => {
    if (selectedLetters.length === letters.length) {
      setSelectedLetters([])
    } else {
      setSelectedLetters(letters.map(letter => letter.id))
    }
  }

  const handleView = (letterId: string) => {
    router.push(`/letters/${letterId}`)
  }

  const handleEdit = (letterId: string) => {
    router.push(`/letters/${letterId}/edit`)
  }

  const handleDownload = async (letterId: string) => {
    try {
      const response = ({ data: await fetchLetterPreview(String(letterId) as any) } as any)
      const result = { success: true, data: response.data } as import('@/lib/api-utils').ApiResponse
      if (result.success && result.data) {
        // In a real app, this would download the PDF
        // For now, we'll just open the preview
        window.open(`/letters/${letterId}`, '_blank')
      }
    } catch (error) {
      console.error('Error downloading letter:', error)
      alert('Failed to download letter')
    }
  }

  const getStatusBadge = (status: string) => {
    const statusConfig: Record<string, { label: string; variant: 'default' | 'secondary' | 'destructive' | 'outline' }> = {
      'DRAFT': { label: 'Draft', variant: 'outline' },
      'SUBMITTED': { label: 'Submitted', variant: 'secondary' },
      'APPROVED': { label: 'Approved', variant: 'default' },
      'REJECTED': { label: 'Rejected', variant: 'destructive' }
    }

    const config = statusConfig[status] || { label: status, variant: 'outline' as const }
    return <Badge variant={config.variant}>{config.label}</Badge>
  }

  const getTypeLabel = (type: string) => {
    const template = letterTemplates.find(t => t.id === type)
    return template?.name || type
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-teal-50 to-slate-50 dark:from-slate-900 dark:via-blue-900 dark:to-teal-900 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <Link href="/">
              <Button variant="outline" className="flex items-center gap-2">
                <ArrowLeft className="h-4 w-4" />
                Back
              </Button>
            </Link>
            <Button 
              onClick={() => setIsCreateDialogOpen(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              <Plus className="h-4 w-4 mr-2" />
              Create Letter
            </Button>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">HR Letters</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">Generate and manage employee letters</p>
        </div>

        {/* Letter Templates */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {letterTemplates.map((template) => (
            <Card 
              key={template.id} 
              className={`${template.color} cursor-pointer hover:shadow-lg transition-shadow`}
              onClick={() => {
                setFormData(prev => ({ ...prev, letterType: template.id }))
                setIsCreateDialogOpen(true)
              }}
            >
              <CardContent className="p-6 text-center">
                <div className="text-4xl mb-2">{template.icon}</div>
                <h3 className="font-semibold text-gray-900 dark:text-white">{template.name}</h3>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Generated Letters List */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Generated Letters</CardTitle>
                <CardDescription>View and manage all generated letters</CardDescription>
              </div>
              {letters.length > 0 && (
                <div className="flex items-center gap-2">
                  <Checkbox 
                    checked={selectedLetters.length === letters.length}
                    onCheckedChange={handleSelectAll}
                  />
                  <span className="text-sm text-gray-600 dark:text-gray-400">Select All</span>
                </div>
              )}
            </div>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="flex items-center justify-center py-8">
                <Loader2 className="h-6 w-6 animate-spin text-blue-600" />
                <span className="ml-2 text-gray-600 dark:text-gray-400">Loading letters...</span>
              </div>
            ) : letters.length === 0 ? (
              <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                No letters found. Click "Create Letter" to get started.
              </div>
            ) : (
              <div className="space-y-4">
                {letters.map((letter) => (
                  <div key={letter.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                    <div className="flex items-center gap-4 flex-1">
                      <Checkbox 
                        checked={selectedLetters.includes(letter.id)}
                        onCheckedChange={() => handleSelectLetter(letter.id)}
                      />
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <p className="font-semibold text-gray-900 dark:text-white">
                            {getTypeLabel(letter.type)} - {letter.employeeName}
                          </p>
                          {getStatusBadge(letter.status)}
                        </div>
                        <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {new Date(letter.date).toLocaleDateString()}
                          </span>
                          <span>ID: {letter.letterId || letter.id}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => handleView(letter.id)}
                        title="View"
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => handleDownload(letter.id)}
                        title="Download"
                      >
                        <Download className="h-4 w-4" />
                      </Button>
                      {letter.status === 'DRAFT' && (
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => handleEdit(letter.id)}
                          title="Edit"
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Create Letter Dialog */}
        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogContent className="sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle>Create New Letter</DialogTitle>
              <DialogDescription>
                Fill in the details to create a new HR letter
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit}>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="letterType">Letter Type <span className="text-red-500">*</span></Label>
                  <Select
                    value={formData.letterType}
                    onValueChange={(value) => handleInputChange('letterType', value)}
                  >
                    <SelectTrigger className={errors.letterType ? 'border-red-500' : ''}>
                      <SelectValue placeholder="Select letter type" />
                    </SelectTrigger>
                    <SelectContent>
                      {letterTypes.map((type) => (
                        <SelectItem key={type.value} value={type.value}>
                          {type.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.letterType && <p className="text-sm text-red-500">{errors.letterType}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="employeeId">Employee <span className="text-red-500">*</span></Label>
                  <Select
                    value={formData.employeeId}
                    onValueChange={(value) => handleInputChange('employeeId', value)}
                  >
                    <SelectTrigger className={errors.employeeId ? 'border-red-500' : ''}>
                      <SelectValue placeholder="Select employee" />
                    </SelectTrigger>
                    <SelectContent>
                      {employees.map((emp) => (
                        <SelectItem key={emp.id} value={emp.id}>
                          {emp.fullName} ({emp.employeeId}) - {toDeptValue(emp.department)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.employeeId && <p className="text-sm text-red-500">{errors.employeeId}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="date">Date <span className="text-red-500">*</span></Label>
                  <Input
                    id="date"
                    type="date"
                    value={formData.date}
                    onChange={(e) => handleInputChange('date', e.target.value)}
                    className={errors.date ? 'border-red-500' : ''}
                  />
                  {errors.date && <p className="text-sm text-red-500">{errors.date}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="additionalInfo">Additional Information</Label>
                  <Textarea
                    id="additionalInfo"
                    value={formData.additionalInfo}
                    onChange={(e) => handleInputChange('additionalInfo', e.target.value)}
                    placeholder="Enter any additional information..."
                    rows={4}
                  />
                </div>
              </div>
              <DialogFooter>
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={() => {
                    setIsCreateDialogOpen(false)
                    setFormData({ letterType: '', employeeId: '', date: '', additionalInfo: '' })
                    setErrors({})
                  }}
                  disabled={isLoading}
                >
                  Cancel
                </Button>
                <Button type="submit" disabled={isLoading}>
                  {isLoading ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Creating...
                    </>
                  ) : (
                    'Create Letter'
                  )}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}

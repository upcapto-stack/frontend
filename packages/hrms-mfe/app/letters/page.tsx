'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { Checkbox } from '@/components/ui/checkbox'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, FileText, Download, Mail, Edit, Trash2, Eye, Plus, Users, Calendar, CheckCircle, Clock } from 'lucide-react'
import Link from 'next/link'

export default function HRLettersPage() {
  const [isLoading, setIsLoading] = useState(false)
  const [selectedLetters, setSelectedLetters] = useState<string[]>([])
  const [formData, setFormData] = useState({
    letterType: '',
    employee: '',
    date: '',
    additionalInfo: ''
  })

  const [errors, setErrors] = useState<Record<string, string>>({})

  const letterTemplates = [
    { id: 'appointment', name: 'Appointment Letter', icon: '📄', color: 'bg-blue-100 dark:bg-blue-900/20' },
    { id: 'transfer', name: 'Transfer Letter', icon: '🔄', color: 'bg-green-100 dark:bg-green-900/20' },
    { id: 'promotion', name: 'Promotion Letter', icon: '⬆️', color: 'bg-purple-100 dark:bg-purple-900/20' },
    { id: 'termination', name: 'Termination Letter', icon: '❌', color: 'bg-red-100 dark:bg-red-900/20' },
    { id: 'experience', name: 'Experience Certificate', icon: '🏆', color: 'bg-yellow-100 dark:bg-yellow-900/20' },
    { id: 'salary', name: 'Salary Certificate', icon: '💰', color: 'bg-orange-100 dark:bg-orange-900/20' },
    { id: 'leave', name: 'Leave Letter', icon: '🏖️', color: 'bg-teal-100 dark:bg-teal-900/20' },
    { id: 'warning', name: 'Warning Letter', icon: '⚠️', color: 'bg-pink-100 dark:bg-pink-900/20' }
  ]

  const employees = [
    { id: 'EMP001', name: 'John Doe', department: 'Sales' },
    { id: 'EMP002', name: 'Jane Smith', department: 'HR' },
    { id: 'EMP003', name: 'Bob Wilson', department: 'Finance' },
    { id: 'EMP004', name: 'Alice M.', department: 'Sales' },
    { id: 'EMP005', name: 'Mike R.', department: 'IT' }
  ]

  const letterTypes = [
    'Appointment Letter',
    'Transfer Letter', 
    'Promotion Letter',
    'Termination Letter',
    'Experience Certificate',
    'Salary Certificate',
    'Leave Letter',
    'Warning Letter'
  ]

  const generatedLetters = [
    {
      id: 'LTR-001',
      type: 'Appointment',
      employee: 'John Doe',
      date: '2024-01-15',
      status: 'Generated',
      actions: ['View', 'Download', 'Edit']
    },
    {
      id: 'LTR-002',
      type: 'Transfer',
      employee: 'Jane Smith',
      date: '2024-01-14',
      status: 'Generated',
      actions: ['View', 'Download', 'Edit']
    },
    {
      id: 'LTR-003',
      type: 'Promotion',
      employee: 'Bob Wilson',
      date: '2024-01-13',
      status: 'Generated',
      actions: ['View', 'Download', 'Edit']
    },
    {
      id: 'LTR-004',
      type: 'Experience',
      employee: 'Alice M.',
      date: '2024-01-12',
      status: 'Generated',
      actions: ['View', 'Download', 'Edit']
    },
    {
      id: 'LTR-005',
      type: 'Salary',
      employee: 'Mike R.',
      date: '2024-01-11',
      status: 'Generated',
      actions: ['View', 'Download', 'Edit']
    }
  ]

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }))
    }
  }

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.letterType) newErrors.letterType = 'Letter type is required'
    if (!formData.employee) newErrors.employee = 'Employee is required'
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
      await new Promise(resolve => setTimeout(resolve, 2000))
      console.log('Letter generation:', formData)
      // Reset form
      setFormData({
        letterType: '',
        employee: '',
        date: '',
        additionalInfo: ''
      })
    } catch (error) {
      console.error('Error generating letter:', error)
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
    if (selectedLetters.length === generatedLetters.length) {
      setSelectedLetters([])
    } else {
      setSelectedLetters(generatedLetters.map(letter => letter.id))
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
              <FileText className="h-8 w-8 text-blue-600" />
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                📄 HR Letters Management
              </h1>
            </div>
            <div className="w-32"></div> {/* Spacer for centering */}
          </div>
          <p className="text-gray-600 dark:text-gray-300 text-center">
            Generate and manage HR letters and certificates
          </p>
        </div>

        {/* Letter Templates */}
        <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg mb-8 transform hover:scale-105 transition-all duration-300 hover:shadow-xl">
          <CardHeader>
            <CardTitle className="text-xl font-bold text-gray-900 dark:text-white">
              📋 Letter Templates
            </CardTitle>
            <CardDescription className="text-gray-600 dark:text-gray-300">
              Pre-built templates for various HR letters
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {letterTemplates.map((template) => (
                <div key={template.id} className={`${template.color} rounded-lg p-6 text-center transform hover:scale-110 transition-all duration-300 shadow-md hover:shadow-lg cursor-pointer`}>
                  <div className="text-4xl mb-3">{template.icon}</div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">{template.name}</h3>
                  <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95">
                    Generate
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Generate Letter Form */}
        <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg mb-8 transform hover:scale-105 transition-all duration-300 hover:shadow-xl">
          <CardHeader>
            <CardTitle className="text-xl font-bold text-gray-900 dark:text-white">
              ✏️ Generate Letter Form
            </CardTitle>
            <CardDescription className="text-gray-600 dark:text-gray-300">
              Create a new HR letter with custom details
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="transform hover:scale-105 transition-all duration-300">
                  <Label htmlFor="letterType" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Letter Type
                  </Label>
                  <Select value={formData.letterType} onValueChange={(value) => handleInputChange('letterType', value)}>
                    <SelectTrigger className="mt-1 h-12 text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105">
                      <SelectValue placeholder="Select letter type" />
                    </SelectTrigger>
                    <SelectContent>
                      {letterTypes.map((type) => (
                        <SelectItem key={type} value={type}>
                          {type}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.letterType && <p className="text-red-500 text-sm mt-1">{errors.letterType}</p>}
                </div>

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
                          {emp.name} - {emp.department}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.employee && <p className="text-red-500 text-sm mt-1">{errors.employee}</p>}
                </div>

                <div className="transform hover:scale-105 transition-all duration-300">
                  <Label htmlFor="date" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Date
                  </Label>
                  <Input
                    id="date"
                    type="date"
                    value={formData.date}
                    onChange={(e) => handleInputChange('date', e.target.value)}
                    className="mt-1 h-12 text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105"
                  />
                  {errors.date && <p className="text-red-500 text-sm mt-1">{errors.date}</p>}
                </div>
              </div>

              <div className="transform hover:scale-105 transition-all duration-300">
                <Label htmlFor="additionalInfo" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Additional Information
                </Label>
                <Textarea
                  id="additionalInfo"
                  value={formData.additionalInfo}
                  onChange={(e) => handleInputChange('additionalInfo', e.target.value)}
                  placeholder="Enter additional information"
                  className="mt-1 min-h-[100px] text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105"
                />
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
                      Generating Letter...
                    </>
                  ) : (
                    <>
                      <FileText className="h-4 w-4 mr-2" />
                      Generate Letter
                    </>
                  )}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Generated Letters Table */}
        <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg mb-8 transform hover:scale-105 transition-all duration-300 hover:shadow-xl">
          <CardHeader>
            <CardTitle className="text-xl font-bold text-gray-900 dark:text-white">
              📊 Generated Letters
            </CardTitle>
            <CardDescription className="text-gray-600 dark:text-gray-300">
              View and manage all generated letters
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200 dark:border-gray-700">
                    <th className="text-left py-3 px-4 font-semibold text-gray-700 dark:text-gray-300">
                      <Checkbox
                        checked={selectedLetters.length === generatedLetters.length}
                        onCheckedChange={handleSelectAll}
                      />
                    </th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700 dark:text-gray-300">Letter ID</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700 dark:text-gray-300">Type</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700 dark:text-gray-300">Employee</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700 dark:text-gray-300">Date</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700 dark:text-gray-300">Status</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700 dark:text-gray-300">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {generatedLetters.map((letter) => (
                    <tr key={letter.id} className="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50 transform hover:scale-105 transition-all duration-300">
                      <td className="py-4 px-4">
                        <Checkbox
                          checked={selectedLetters.includes(letter.id)}
                          onCheckedChange={() => handleSelectLetter(letter.id)}
                        />
                      </td>
                      <td className="py-4 px-4">
                        <span className="font-medium text-gray-700 dark:text-gray-300">{letter.id}</span>
                      </td>
                      <td className="py-4 px-4">
                        <span className="text-gray-900 dark:text-white">{letter.type}</span>
                      </td>
                      <td className="py-4 px-4">
                        <span className="text-gray-600 dark:text-gray-400">{letter.employee}</span>
                      </td>
                      <td className="py-4 px-4">
                        <span className="text-gray-600 dark:text-gray-400">{letter.date}</span>
                      </td>
                      <td className="py-4 px-4">
                        <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                          {letter.status}
                        </Badge>
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex space-x-2">
                          <Button variant="outline" size="sm" className="text-blue-600 hover:text-blue-700 hover:bg-blue-50 dark:hover:bg-blue-900/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm" className="text-green-600 hover:text-green-700 hover:bg-green-50 dark:hover:bg-green-900/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95">
                            <Download className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm" className="text-purple-600 hover:text-purple-700 hover:bg-purple-50 dark:hover:bg-purple-900/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95">
                            <Edit className="h-4 w-4" />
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

        {/* Bulk Actions */}
        <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg transform hover:scale-105 transition-all duration-300 hover:shadow-xl">
          <CardHeader>
            <CardTitle className="text-xl font-bold text-gray-900 dark:text-white">
              ⚡ Bulk Actions
            </CardTitle>
            <CardDescription className="text-gray-600 dark:text-gray-300">
              Perform actions on selected letters
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <div className="flex items-center space-x-2">
                <Checkbox
                  checked={selectedLetters.length === generatedLetters.length}
                  onCheckedChange={handleSelectAll}
                />
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Select All</Label>
              </div>
              <Button variant="outline" className="text-green-600 hover:text-green-700 hover:bg-green-50 dark:hover:bg-green-900/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95">
                <Download className="h-4 w-4 mr-2" />
                Download All
              </Button>
              <Button variant="outline" className="text-blue-600 hover:text-blue-700 hover:bg-blue-50 dark:hover:bg-blue-900/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95">
                <Mail className="h-4 w-4 mr-2" />
                Email All
              </Button>
              <Button variant="outline" className="text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95">
                <Trash2 className="h-4 w-4 mr-2" />
                Delete Selected
              </Button>
              <Button variant="outline" className="text-purple-600 hover:text-purple-700 hover:bg-purple-50 dark:hover:bg-purple-900/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95">
                <FileText className="h-4 w-4 mr-2" />
                Archive
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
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
              <Button variant="outline" className="flex items-center gap-2">
                <ArrowLeft className="h-4 w-4" />
                Back
              </Button>
            </Link>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">HR Letters</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">Generate and manage employee letters</p>
        </div>

        {/* Letter Templates */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {letterTemplates.map((template) => (
            <Card key={template.id} className={`${template.color} cursor-pointer hover:shadow-lg transition-shadow`}>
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
            <CardTitle>Generated Letters</CardTitle>
            <CardDescription>View and manage all generated letters</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {generatedLetters.map((letter) => (
                <div key={letter.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-4">
                    <Checkbox 
                      checked={selectedLetters.includes(letter.id)}
                      onCheckedChange={() => handleSelectLetter(letter.id)}
                    />
                    <div>
                      <p className="font-semibold">{letter.type} - {letter.employee}</p>
                      <p className="text-sm text-gray-500">{letter.date}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline">
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button size="sm" variant="outline">
                      <Download className="h-4 w-4" />
                    </Button>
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
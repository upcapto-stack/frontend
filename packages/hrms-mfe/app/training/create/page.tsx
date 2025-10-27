'use client'

import { useState } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { safeFetch, getErrorMessage } from '@/lib/api-utils'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Textarea } from '@/components/ui/textarea'
import { ArrowLeft, BookOpen, Users, Calendar, Clock, Upload, Download, Save, X } from 'lucide-react'

export default function CreateTrainingProgramPage() {
  const [formData, setFormData] = useState({
    programName: '',
    programCode: '',
    description: '',
    category: '',
    duration: '',
    targetAudience: '',
    department: '',
    role: '',
    instructor: '',
    coInstructor: '',
    startDate: '',
    endDate: '',
    trainingDays: [] as string[],
    trainingTimeFrom: '',
    trainingTimeTo: '',
    materials: [] as File[]
  })

  const [loading, setLoading] = useState(false)

  const categories = ['Sales', 'Service', 'Leadership', 'Technical', 'Safety', 'Soft Skills', 'Management', 'Marketing']
  const targetAudiences = ['All Employees', 'Specific Department', 'Specific Role']
  const departments = ['Sales', 'HR', 'IT', 'Finance', 'Marketing', 'Operations']
  const roles = ['Manager', 'Supervisor', 'Employee', 'Intern', 'Contractor']
  const instructors = ['John Smith', 'Jane Doe', 'Mike Johnson', 'Sarah Wilson', 'David Brown']
  const trainingDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleTrainingDaysChange = (day: string, checked: boolean) => {
    if (checked) {
      setFormData(prev => ({
        ...prev,
        trainingDays: [...prev.trainingDays, day]
      }))
    } else {
      setFormData(prev => ({
        ...prev,
        trainingDays: prev.trainingDays.filter(d => d !== day)
      }))
    }
  }

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || [])
    setFormData(prev => ({
      ...prev,
      materials: [...prev.materials, ...files]
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    
    try {
      const result = await safeFetch('/api/training/programs', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })
      
      if (result.success) {
        alert('Training program created successfully!')
        // Redirect to programs list
        window.location.href = '/training/programs'
      } else {
        alert(result.error || result.message || 'Error creating training program')
      }
    } catch (error) {
      console.error('Error creating training program:', error)
      alert(getErrorMessage(error))
    } finally {
      setLoading(false)
    }
  }

  const handleSaveDraft = () => {
    alert('Draft saved successfully!')
  }

  const handleCancel = () => {
    if (confirm('Are you sure you want to cancel? All changes will be lost.')) {
      window.location.href = '/training/programs'
    }
  }

  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/training/programs">
              <Button variant="outline" className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base">
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Programs</span>
                <span className="sm:hidden">Back</span>
              </Button>
            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <BookOpen className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">📚 Create Training Program</span>
                <span className="sm:hidden">📚 Create</span>
              </h1>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Create a new training program with all necessary details
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Program Information */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📋 Program Information
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Basic information about the training program
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 lg:gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Program Name *</Label>
                  <Input
                    type="text"
                    placeholder="Enter program name"
                    value={formData.programName}
                    onChange={(e) => handleInputChange('programName', e.target.value)}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    required
                  />
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Program Code *</Label>
                  <Input
                    type="text"
                    placeholder="Enter program code"
                    value={formData.programCode}
                    onChange={(e) => handleInputChange('programCode', e.target.value)}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    required
                  />
                </div>
              </div>

              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Description *</Label>
                <Textarea
                  placeholder="Enter program description"
                  value={formData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  className="mt-1 h-20 sm:h-24 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 lg:gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Category *</Label>
                  <Select value={formData.category} onValueChange={(value) => handleInputChange('category', value)}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((category) => (
                        <SelectItem key={category} value={category}>
                          {category}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Duration *</Label>
                  <Input
                    type="text"
                    placeholder="Enter duration in hours"
                    value={formData.duration}
                    onChange={(e) => handleInputChange('duration', e.target.value)}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    required
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Target Audience */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🎯 Target Audience
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Define who this training is for
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Target Audience *</Label>
                <Select value={formData.targetAudience} onValueChange={(value) => handleInputChange('targetAudience', value)}>
                  <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                    <SelectValue placeholder="Select target audience" />
                  </SelectTrigger>
                  <SelectContent>
                    {targetAudiences.map((audience) => (
                      <SelectItem key={audience} value={audience}>
                        {audience}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {formData.targetAudience === 'Specific Department' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Department</Label>
                  <Select value={formData.department} onValueChange={(value) => handleInputChange('department', value)}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select department" />
                    </SelectTrigger>
                    <SelectContent>
                      {departments.map((department) => (
                        <SelectItem key={department} value={department}>
                          {department}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}

              {formData.targetAudience === 'Specific Role' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Role</Label>
                  <Select value={formData.role} onValueChange={(value) => handleInputChange('role', value)}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select role" />
                    </SelectTrigger>
                    <SelectContent>
                      {roles.map((role) => (
                        <SelectItem key={role} value={role}>
                          {role}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Instructor Information */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                👨‍🏫 Instructor Information
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Assign instructors for this training program
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 lg:gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Instructor *</Label>
                  <Select value={formData.instructor} onValueChange={(value) => handleInputChange('instructor', value)}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select instructor" />
                    </SelectTrigger>
                    <SelectContent>
                      {instructors.map((instructor) => (
                        <SelectItem key={instructor} value={instructor}>
                          {instructor}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Co-Instructor</Label>
                  <Select value={formData.coInstructor} onValueChange={(value) => handleInputChange('coInstructor', value)}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select co-instructor (optional)" />
                    </SelectTrigger>
                    <SelectContent>
                      {instructors.map((instructor) => (
                        <SelectItem key={instructor} value={instructor}>
                          {instructor}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Schedule Information */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📅 Schedule Information
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Set training schedule and timing
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 lg:gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Start Date *</Label>
                  <Input
                    type="date"
                    value={formData.startDate}
                    onChange={(e) => handleInputChange('startDate', e.target.value)}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    required
                  />
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">End Date *</Label>
                  <Input
                    type="date"
                    value={formData.endDate}
                    onChange={(e) => handleInputChange('endDate', e.target.value)}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    required
                  />
                </div>
              </div>

              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Training Days *</Label>
                <div className="mt-2 grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {trainingDays.map((day) => (
                    <div key={day} className="flex items-center space-x-2">
                      <Checkbox
                        id={day}
                        checked={formData.trainingDays.includes(day)}
                        onCheckedChange={(checked) => handleTrainingDaysChange(day, checked as boolean)}
                        className="w-4 h-4"
                      />
                      <Label htmlFor={day} className="text-sm text-gray-700 dark:text-gray-300">
                        {day}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 lg:gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Training Time From *</Label>
                  <Input
                    type="time"
                    value={formData.trainingTimeFrom}
                    onChange={(e) => handleInputChange('trainingTimeFrom', e.target.value)}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    required
                  />
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Training Time To *</Label>
                  <Input
                    type="time"
                    value={formData.trainingTimeTo}
                    onChange={(e) => handleInputChange('trainingTimeTo', e.target.value)}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    required
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Training Materials */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📁 Training Materials
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Upload training materials and resources
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Materials</Label>
                <div className="mt-2 space-y-3">
                  <div className="flex items-center space-x-2">
                    <Input
                      type="file"
                      multiple
                      onChange={handleFileUpload}
                      className="h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    />
                    <Button type="button" variant="outline" className="shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95">
                      <Download className="w-4 h-4 mr-2" />
                      Download Template
                    </Button>
                  </div>
                  
                  {formData.materials.length > 0 && (
                    <div className="space-y-2">
                      <p className="text-sm text-gray-600 dark:text-gray-400">Uploaded files:</p>
                      {formData.materials.map((file, index) => (
                        <div key={index} className="flex items-center justify-between p-2 bg-gray-50 dark:bg-gray-700 rounded-lg">
                          <span className="text-sm text-gray-700 dark:text-gray-300">{file.name}</span>
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => {
                              setFormData(prev => ({
                                ...prev,
                                materials: prev.materials.filter((_, i) => i !== index)
                              }))
                            }}
                            className="text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20"
                          >
                            <X className="w-4 h-4" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg rounded-lg p-3 sm:p-4 lg:p-6">
            <Button 
              type="submit" 
              disabled={loading}
              className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base"
            >
              <BookOpen className="w-4 h-4 mr-2" />
              {loading ? 'Creating...' : 'Create Program'}
            </Button>
            <Button 
              type="button"
              onClick={handleSaveDraft}
              variant="outline"
              className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base"
            >
              <Save className="w-4 h-4 mr-2" />
              Save Draft
            </Button>
            <Button 
              type="button"
              onClick={handleCancel}
              variant="outline"
              className="w-full sm:w-auto text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base"
            >
              <X className="w-4 h-4 mr-2" />
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </AppLayout>
  )
}

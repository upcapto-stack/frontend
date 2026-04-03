'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { 
  ChevronRight,
  Save,
  Eye,
  Send,
  Clock,
  Plus,
  Minus,
  X,
  FileText,
  Building2,
  MapPin,
  DollarSign,
  Calendar,
  User,
  Settings,
  AlertCircle,
  CheckCircle
} from 'lucide-react'

interface JobFormState {
  jobTitle: string
  department: string
  jobType: string
  location: string
  store: string
  experience: string
  salaryRange: { min: string; max: string }
  postedBy: string
  postedDate: string
  jobSummary: string
  keyResponsibilities: string[]
  requiredQualifications: string[]
  preferredQualifications: string[]
  applicationDeadline: string
  maxApplications: number
  interviewRounds: number
  hiringManager: string
  autoScreening: boolean
  publicPosting: boolean
}

type JobFormErrors = Partial<
  Pick<JobFormState, 'jobTitle' | 'department' | 'location' | 'jobSummary' | 'applicationDeadline'>
>

type JobArrayField = 'keyResponsibilities' | 'requiredQualifications' | 'preferredQualifications'

export default function CreateJobPostingPage() {
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [formData, setFormData] = useState<JobFormState>({
    // Basic Information
    jobTitle: '',
    department: '',
    jobType: 'full-time',
    location: '',
    store: '',
    experience: '',
    salaryRange: {
      min: '',
      max: ''
    },
    postedBy: 'HR Manager',
    postedDate: new Date().toISOString().split('T')[0],
    
    // Job Description
    jobSummary: '',
    keyResponsibilities: [''],
    requiredQualifications: [''],
    preferredQualifications: [''],
    
    // Recruitment Settings
    applicationDeadline: '',
    maxApplications: 50,
    interviewRounds: 2,
    hiringManager: '',
    autoScreening: true,
    publicPosting: true
  })

  const [departments] = useState([
    'Optometry',
    'Sales',
    'Management',
    'Lab',
    'HR',
    'Finance',
    'Technology',
    'Support',
    'Marketing',
    'Operations'
  ])

  const [locations] = useState([
    'Mumbai',
    'Delhi',
    'Bangalore',
    'Chennai',
    'Pune',
    'Hyderabad',
    'Kolkata',
    'Ahmedabad'
  ])

  const [stores] = useState([
    'LensTrack Mumbai Central',
    'LensTrack Delhi Central',
    'LensTrack Bangalore Central',
    'LensTrack Chennai Central',
    'LensTrack Pune Central'
  ])

  const [hiringManagers] = useState([
    'Dr. Sarah Johnson',
    'Mr. Rajesh Kumar',
    'Ms. Priya Sharma',
    'Dr. Michael Chen',
    'Ms. Lisa Wang'
  ])

  const [errors, setErrors] = useState<JobFormErrors>({})

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 1000)
    return () => clearTimeout(timer)
  }, [])

  const handleInputChange = <K extends keyof JobFormState>(field: K, value: JobFormState[K]) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleNestedInputChange = (
    parent: 'salaryRange',
    field: keyof JobFormState['salaryRange'],
    value: string
  ) => {
    setFormData(prev => ({
      ...prev,
      [parent]: {
        ...prev[parent],
        [field]: value
      }
    }))
  }

  const handleArrayChange = (field: JobArrayField, index: number, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field].map((item, i) => (i === index ? value : item))
    }))
  }

  const addArrayItem = (field: JobArrayField) => {
    setFormData(prev => ({
      ...prev,
      [field]: [...prev[field], '']
    }))
  }

  const removeArrayItem = (field: JobArrayField, index: number) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field].filter((_, i) => i !== index)
    }))
  }

  const validateForm = () => {
    const newErrors: JobFormErrors = {}

    if (!formData.jobTitle) newErrors.jobTitle = 'Job title is required'
    if (!formData.department) newErrors.department = 'Department is required'
    if (!formData.location) newErrors.location = 'Location is required'
    if (!formData.jobSummary) newErrors.jobSummary = 'Job summary is required'
    if (!formData.applicationDeadline) newErrors.applicationDeadline = 'Application deadline is required'

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSave = async (type: 'draft' | 'publish' | 'preview') => {
    if (type === 'draft' || type === 'preview' || validateForm()) {
      setIsSaving(true)
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000))
      setIsSaving(false)
      
      if (type === 'draft') {
        alert('Job posting saved as draft')
      } else if (type === 'preview') {
        alert('Preview mode (no publish)')
      } else {
        alert('Job posting published successfully')
      }
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-slate-600 dark:text-slate-400">Loading Job Creation Form...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      {/* Header */}
      <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl border-b border-slate-200/60 dark:border-slate-700/60 sticky top-0 z-50">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/recruitment/jobs" className="flex items-center space-x-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">
                <ChevronRight className="w-4 h-4 rotate-180" />
                <span className="text-sm font-medium">Back to Job Postings</span>
              </Link>
              <div className="h-6 w-px bg-slate-300 dark:bg-slate-600"></div>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-green-600 to-emerald-600 rounded-xl flex items-center justify-center">
                  <Plus className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Create Job Posting</h1>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Create a new job posting</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <button 
                onClick={() => handleSave('draft')}
                disabled={isSaving}
                className="flex items-center space-x-2 px-4 py-2 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-600 transition-colors disabled:opacity-50"
              >
                <Save className="w-4 h-4" />
                {isSaving ? 'Saving...' : 'Save Draft'}
              </button>
              <button 
                onClick={() => handleSave('preview')}
                className="flex items-center space-x-2 px-4 py-2 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-600 transition-colors"
              >
                <Eye className="w-4 h-4" />
                Preview
              </button>
              <button 
                onClick={() => handleSave('publish')}
                disabled={isSaving}
                className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700 transition-colors disabled:opacity-50"
              >
                <Send className="w-4 h-4" />
                {isSaving ? 'Publishing...' : 'Publish Now'}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6 max-w-4xl mx-auto space-y-6">
        {/* Basic Information */}
        <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Basic Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Job Title *
              </label>
              <input
                type="text"
                value={formData.jobTitle}
                onChange={(e) => handleInputChange('jobTitle', e.target.value)}
                className={`w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 ${
                  errors.jobTitle ? 'border-red-500' : 'border-slate-200 dark:border-slate-600'
                } bg-white dark:bg-slate-700 text-slate-900 dark:text-white`}
                placeholder="e.g., Senior Optometrist"
              />
              {errors.jobTitle && <p className="text-red-500 text-xs mt-1">{errors.jobTitle}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Department *
              </label>
              <select
                value={formData.department}
                onChange={(e) => handleInputChange('department', e.target.value)}
                className={`w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 ${
                  errors.department ? 'border-red-500' : 'border-slate-200 dark:border-slate-600'
                } bg-white dark:bg-slate-700 text-slate-900 dark:text-white`}
              >
                <option value="">Select Department</option>
                {departments.map((dept) => (
                  <option key={dept} value={dept}>{dept}</option>
                ))}
              </select>
              {errors.department && <p className="text-red-500 text-xs mt-1">{errors.department}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Job Type
              </label>
              <select
                value={formData.jobType}
                onChange={(e) => handleInputChange('jobType', e.target.value)}
                className="w-full px-3 py-2 border border-slate-200 dark:border-slate-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
              >
                <option value="full-time">Full-time</option>
                <option value="part-time">Part-time</option>
                <option value="contract">Contract</option>
                <option value="internship">Internship</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Location *
              </label>
              <select
                value={formData.location}
                onChange={(e) => handleInputChange('location', e.target.value)}
                className={`w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 ${
                  errors.location ? 'border-red-500' : 'border-slate-200 dark:border-slate-600'
                } bg-white dark:bg-slate-700 text-slate-900 dark:text-white`}
              >
                <option value="">Select Location</option>
                {locations.map((location) => (
                  <option key={location} value={location}>{location}</option>
                ))}
              </select>
              {errors.location && <p className="text-red-500 text-xs mt-1">{errors.location}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Store
              </label>
              <select
                value={formData.store}
                onChange={(e) => handleInputChange('store', e.target.value)}
                className="w-full px-3 py-2 border border-slate-200 dark:border-slate-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
              >
                <option value="">Select Store</option>
                {stores.map((store) => (
                  <option key={store} value={store}>{store}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Experience Required
              </label>
              <input
                type="text"
                value={formData.experience}
                onChange={(e) => handleInputChange('experience', e.target.value)}
                className="w-full px-3 py-2 border border-slate-200 dark:border-slate-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
                placeholder="e.g., 3-5 years"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Salary Range (Min)
              </label>
              <input
                type="number"
                value={formData.salaryRange.min}
                onChange={(e) => handleNestedInputChange('salaryRange', 'min', e.target.value)}
                className="w-full px-3 py-2 border border-slate-200 dark:border-slate-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
                placeholder="400000"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Salary Range (Max)
              </label>
              <input
                type="number"
                value={formData.salaryRange.max}
                onChange={(e) => handleNestedInputChange('salaryRange', 'max', e.target.value)}
                className="w-full px-3 py-2 border border-slate-200 dark:border-slate-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
                placeholder="600000"
              />
            </div>
          </div>
        </div>

        {/* Job Description */}
        <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Job Description</h3>
          
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Job Summary *
              </label>
              <textarea
                value={formData.jobSummary}
                onChange={(e) => handleInputChange('jobSummary', e.target.value)}
                rows={4}
                className={`w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 ${
                  errors.jobSummary ? 'border-red-500' : 'border-slate-200 dark:border-slate-600'
                } bg-white dark:bg-slate-700 text-slate-900 dark:text-white`}
                placeholder="We are looking for an experienced Senior Optometrist to join our team at LensTrack Mumbai Central. The ideal candidate should have 3-5 years of experience in optometry and be able to work in a fast-paced retail environment."
              />
              {errors.jobSummary && <p className="text-red-500 text-xs mt-1">{errors.jobSummary}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Key Responsibilities
              </label>
              {formData.keyResponsibilities.map((responsibility, index) => (
                <div key={index} className="flex items-center space-x-2 mb-2">
                  <input
                    type="text"
                    value={responsibility}
                    onChange={(e) => handleArrayChange('keyResponsibilities', index, e.target.value)}
                    className="flex-1 px-3 py-2 border border-slate-200 dark:border-slate-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
                    placeholder="e.g., Conduct comprehensive eye examinations"
                  />
                  {formData.keyResponsibilities.length > 1 && (
                    <button
                      onClick={() => removeArrayItem('keyResponsibilities', index)}
                      className="p-2 text-red-500 hover:text-red-700 transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
              <button
                onClick={() => addArrayItem('keyResponsibilities')}
                className="flex items-center space-x-2 text-blue-600 hover:text-blue-700 text-sm font-medium"
              >
                <Plus className="w-4 h-4" />
                <span>Add Responsibility</span>
              </button>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Required Qualifications
              </label>
              {formData.requiredQualifications.map((qualification, index) => (
                <div key={index} className="flex items-center space-x-2 mb-2">
                  <input
                    type="text"
                    value={qualification}
                    onChange={(e) => handleArrayChange('requiredQualifications', index, e.target.value)}
                    className="flex-1 px-3 py-2 border border-slate-200 dark:border-slate-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
                    placeholder="e.g., Bachelor's degree in Optometry (B.Optom)"
                  />
                  {formData.requiredQualifications.length > 1 && (
                    <button
                      onClick={() => removeArrayItem('requiredQualifications', index)}
                      className="p-2 text-red-500 hover:text-red-700 transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
              <button
                onClick={() => addArrayItem('requiredQualifications')}
                className="flex items-center space-x-2 text-blue-600 hover:text-blue-700 text-sm font-medium"
              >
                <Plus className="w-4 h-4" />
                <span>Add Qualification</span>
              </button>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Preferred Qualifications
              </label>
              {formData.preferredQualifications.map((qualification, index) => (
                <div key={index} className="flex items-center space-x-2 mb-2">
                  <input
                    type="text"
                    value={qualification}
                    onChange={(e) => handleArrayChange('preferredQualifications', index, e.target.value)}
                    className="flex-1 px-3 py-2 border border-slate-200 dark:border-slate-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
                    placeholder="e.g., Master's degree in Optometry"
                  />
                  {formData.preferredQualifications.length > 1 && (
                    <button
                      onClick={() => removeArrayItem('preferredQualifications', index)}
                      className="p-2 text-red-500 hover:text-red-700 transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
              <button
                onClick={() => addArrayItem('preferredQualifications')}
                className="flex items-center space-x-2 text-blue-600 hover:text-blue-700 text-sm font-medium"
              >
                <Plus className="w-4 h-4" />
                <span>Add Qualification</span>
              </button>
            </div>
          </div>
        </div>

        {/* Recruitment Settings */}
        <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Recruitment Settings</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Application Deadline *
              </label>
              <input
                type="date"
                value={formData.applicationDeadline}
                onChange={(e) => handleInputChange('applicationDeadline', e.target.value)}
                className={`w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 ${
                  errors.applicationDeadline ? 'border-red-500' : 'border-slate-200 dark:border-slate-600'
                } bg-white dark:bg-slate-700 text-slate-900 dark:text-white`}
              />
              {errors.applicationDeadline && <p className="text-red-500 text-xs mt-1">{errors.applicationDeadline}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Max Applications
              </label>
              <input
                type="number"
                value={formData.maxApplications}
                onChange={(e) => handleInputChange('maxApplications', parseInt(e.target.value))}
                className="w-full px-3 py-2 border border-slate-200 dark:border-slate-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Interview Rounds
              </label>
              <input
                type="number"
                value={formData.interviewRounds}
                onChange={(e) => handleInputChange('interviewRounds', parseInt(e.target.value))}
                className="w-full px-3 py-2 border border-slate-200 dark:border-slate-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Hiring Manager
              </label>
              <select
                value={formData.hiringManager}
                onChange={(e) => handleInputChange('hiringManager', e.target.value)}
                className="w-full px-3 py-2 border border-slate-200 dark:border-slate-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
              >
                <option value="">Select Hiring Manager</option>
                {hiringManagers.map((manager) => (
                  <option key={manager} value={manager}>{manager}</option>
                ))}
              </select>
            </div>

            <div className="flex items-center space-x-4">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={formData.autoScreening}
                  onChange={(e) => handleInputChange('autoScreening', e.target.checked)}
                  className="rounded border-slate-300 dark:border-slate-600"
                />
                <span className="ml-2 text-sm text-slate-700 dark:text-slate-300">Auto-screening</span>
              </label>
            </div>

            <div className="flex items-center space-x-4">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={formData.publicPosting}
                  onChange={(e) => handleInputChange('publicPosting', e.target.checked)}
                  className="rounded border-slate-300 dark:border-slate-600"
                />
                <span className="ml-2 text-sm text-slate-700 dark:text-slate-300">Public Posting</span>
              </label>
            </div>
          </div>
        </div>

        {/* Publishing Options */}
        <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Publishing Options</h3>
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => handleSave('draft')}
              disabled={isSaving}
              className="flex items-center space-x-2 px-6 py-3 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-600 transition-colors disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              Save as Draft
            </button>
            
            <button 
              onClick={() => handleSave('preview')}
              className="flex items-center space-x-2 px-6 py-3 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-600 transition-colors"
            >
              <Eye className="w-4 h-4" />
              Preview
            </button>
            
            <button 
              onClick={() => handleSave('publish')}
              disabled={isSaving}
              className="flex items-center space-x-2 px-6 py-3 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700 transition-colors disabled:opacity-50"
            >
              <Send className="w-4 h-4" />
              {isSaving ? 'Publishing...' : 'Publish Now'}
            </button>
            
            <button className="flex items-center space-x-2 px-6 py-3 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-600 transition-colors">
              <Clock className="w-4 h-4" />
              Schedule Publish
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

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
  Calendar,
  User,
  Settings,
  AlertCircle,
  CheckCircle,
  Video,
  Phone,
  Mail,
  MessageSquare,
  Users,
  CalendarDays,
  Clock3,
  Briefcase
} from 'lucide-react'

interface InterviewFormState {
  candidateName: string
  candidateEmail: string
  candidatePhone: string
  jobTitle: string
  interviewDate: string
  interviewTime: string
  duration: number
  type: string
  round: number
  location: string
  interviewer: string
  backupInterviewer: string
  venue: string
  address: string
  meetingLink: string
  instructions: string
  sendEmailToCandidate: boolean
  sendEmailToInterviewer: boolean
  sendSMSToCandidate: boolean
  sendCalendarInvite: boolean
  sendReminder24Hours: boolean
  sendReminder2Hours: boolean
  agenda: string[]
}

type InterviewFormErrors = Partial<
  Pick<InterviewFormState, 'interviewDate' | 'interviewTime' | 'interviewer' | 'venue' | 'meetingLink'>
>

export default function ScheduleInterviewPage() {
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [formData, setFormData] = useState<InterviewFormState>({
    // Candidate Information
    candidateName: 'Dr. Priya Sharma',
    candidateEmail: 'priya.sharma@email.com',
    candidatePhone: '+91 98765 43210',
    jobTitle: 'Senior Optometrist',
    
    // Interview Details
    interviewDate: '',
    interviewTime: '',
    duration: 60,
    type: 'technical',
    round: 1,
    location: 'office',
    
    // Interviewer Information
    interviewer: '',
    backupInterviewer: '',
    
    // Location Details
    venue: '',
    address: 'LensTrack Mumbai Central, MG Road, Mumbai - 400001',
    meetingLink: '',
    instructions: 'Please bring your original certificates and ID proof',
    
    // Notification Settings
    sendEmailToCandidate: true,
    sendEmailToInterviewer: true,
    sendSMSToCandidate: true,
    sendCalendarInvite: true,
    sendReminder24Hours: true,
    sendReminder2Hours: true,
    
    // Interview Agenda
    agenda: [
      'Introduction and company overview (10 minutes)',
      'Technical skills assessment (30 minutes)',
      'Experience discussion (15 minutes)',
      'Q&A session (5 minutes)'
    ]
  })

  const [interviewTypes] = useState([
    { value: 'technical', label: 'Technical' },
    { value: 'hr', label: 'HR' },
    { value: 'management', label: 'Management' },
    { value: 'panel', label: 'Panel' },
    { value: 'final', label: 'Final' }
  ])

  const [interviewRounds] = useState([
    { value: 1, label: 'Round 1' },
    { value: 2, label: 'Round 2' },
    { value: 3, label: 'Round 3' },
    { value: 4, label: 'Round 4' }
  ])

  const [durations] = useState([
    { value: 30, label: '30 minutes' },
    { value: 45, label: '45 minutes' },
    { value: 60, label: '60 minutes' },
    { value: 90, label: '90 minutes' },
    { value: 120, label: '120 minutes' }
  ])

  const [locations] = useState([
    { value: 'office', label: 'Office' },
    { value: 'online', label: 'Online' },
    { value: 'phone', label: 'Phone' }
  ])

  const [venues] = useState([
    'Conference Room A',
    'Conference Room B',
    'Conference Room C',
    'Meeting Room 1',
    'Meeting Room 2',
    'Board Room'
  ])

  const [interviewers] = useState([
    'Dr. Sarah Johnson',
    'Mr. Rajesh Kumar',
    'Ms. Priya Sharma',
    'Dr. Michael Chen',
    'Ms. Lisa Wang',
    'Mr. David Kim',
    'Ms. Anjali Patel'
  ])

  const [errors, setErrors] = useState<InterviewFormErrors>({})

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 1000)
    return () => clearTimeout(timer)
  }, [])

  const handleInputChange = <K extends keyof InterviewFormState>(field: K, value: InterviewFormState[K]) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleArrayChange = (field: 'agenda', index: number, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field].map((item, i) => (i === index ? value : item))
    }))
  }

  const addArrayItem = (field: 'agenda') => {
    setFormData(prev => ({
      ...prev,
      [field]: [...prev[field], '']
    }))
  }

  const removeArrayItem = (field: 'agenda', index: number) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field].filter((_, i) => i !== index)
    }))
  }

  const validateForm = () => {
    const newErrors: InterviewFormErrors = {}

    if (!formData.interviewDate) newErrors.interviewDate = 'Interview date is required'
    if (!formData.interviewTime) newErrors.interviewTime = 'Interview time is required'
    if (!formData.interviewer) newErrors.interviewer = 'Interviewer is required'
    if (formData.location === 'office' && !formData.venue) newErrors.venue = 'Venue is required for office interviews'
    if (formData.location === 'online' && !formData.meetingLink)
      newErrors.meetingLink = 'Meeting link is required for online interviews'

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSave = async (type: 'draft' | 'preview' | 'schedule') => {
    if (type === 'draft' || type === 'preview' || validateForm()) {
      setIsSaving(true)
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000))
      setIsSaving(false)

      if (type === 'draft') {
        alert('Interview scheduled and saved as draft')
      } else if (type === 'preview') {
        alert('Preview (not scheduled)')
      } else {
        alert('Interview scheduled and notifications sent')
      }
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-slate-600 dark:text-slate-400">Loading Interview Scheduling...</p>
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
              <Link href="/recruitment/interviews" className="flex items-center space-x-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">
                <ChevronRight className="w-4 h-4 rotate-180" />
                <span className="text-sm font-medium">Back to Interviews</span>
              </Link>
              <div className="h-6 w-px bg-slate-300 dark:bg-slate-600"></div>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-xl flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Schedule Interview</h1>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Schedule interview with {formData.candidateName}</p>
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
                Preview Email
              </button>
              <button 
                onClick={() => handleSave('schedule')}
                disabled={isSaving}
                className="flex items-center space-x-2 px-4 py-2 bg-purple-600 text-white rounded-lg text-sm font-medium hover:bg-purple-700 transition-colors disabled:opacity-50"
              >
                <Send className="w-4 h-4" />
                {isSaving ? 'Scheduling...' : 'Send & Schedule'}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6 max-w-4xl mx-auto space-y-6">
        {/* Candidate Information */}
        <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Candidate Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Candidate Name</label>
              <div className="flex items-center space-x-2">
                <User className="w-4 h-4 text-slate-400" />
                <span className="text-sm text-slate-900 dark:text-white">{formData.candidateName}</span>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Email</label>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-slate-400" />
                <span className="text-sm text-slate-900 dark:text-white">{formData.candidateEmail}</span>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Phone</label>
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-slate-400" />
                <span className="text-sm text-slate-900 dark:text-white">{formData.candidatePhone}</span>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Job Position</label>
              <div className="flex items-center space-x-2">
                <Briefcase className="w-4 h-4 text-slate-400" />
                <span className="text-sm text-slate-900 dark:text-white">{formData.jobTitle}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Interview Details */}
        <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Interview Details</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Interview Date *
              </label>
              <input
                type="date"
                value={formData.interviewDate}
                onChange={(e) => handleInputChange('interviewDate', e.target.value)}
                className={`w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 ${
                  errors.interviewDate ? 'border-red-500' : 'border-slate-200 dark:border-slate-600'
                } bg-white dark:bg-slate-700 text-slate-900 dark:text-white`}
              />
              {errors.interviewDate && <p className="text-red-500 text-xs mt-1">{errors.interviewDate}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Interview Time *
              </label>
              <input
                type="time"
                value={formData.interviewTime}
                onChange={(e) => handleInputChange('interviewTime', e.target.value)}
                className={`w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 ${
                  errors.interviewTime ? 'border-red-500' : 'border-slate-200 dark:border-slate-600'
                } bg-white dark:bg-slate-700 text-slate-900 dark:text-white`}
              />
              {errors.interviewTime && <p className="text-red-500 text-xs mt-1">{errors.interviewTime}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Duration</label>
              <select
                value={formData.duration}
                onChange={(e) => handleInputChange('duration', parseInt(e.target.value))}
                className="w-full px-3 py-2 border border-slate-200 dark:border-slate-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
              >
                {durations.map((duration) => (
                  <option key={duration.value} value={duration.value}>{duration.label}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Interview Type</label>
              <select
                value={formData.type}
                onChange={(e) => handleInputChange('type', e.target.value)}
                className="w-full px-3 py-2 border border-slate-200 dark:border-slate-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
              >
                {interviewTypes.map((type) => (
                  <option key={type.value} value={type.value}>{type.label}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Round</label>
              <select
                value={formData.round}
                onChange={(e) => handleInputChange('round', parseInt(e.target.value))}
                className="w-full px-3 py-2 border border-slate-200 dark:border-slate-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
              >
                {interviewRounds.map((round) => (
                  <option key={round.value} value={round.value}>{round.label}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Location</label>
              <select
                value={formData.location}
                onChange={(e) => handleInputChange('location', e.target.value)}
                className="w-full px-3 py-2 border border-slate-200 dark:border-slate-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
              >
                {locations.map((location) => (
                  <option key={location.value} value={location.value}>{location.label}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Interviewer Information */}
        <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Interviewer Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Primary Interviewer *
              </label>
              <select
                value={formData.interviewer}
                onChange={(e) => handleInputChange('interviewer', e.target.value)}
                className={`w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 ${
                  errors.interviewer ? 'border-red-500' : 'border-slate-200 dark:border-slate-600'
                } bg-white dark:bg-slate-700 text-slate-900 dark:text-white`}
              >
                <option value="">Select Interviewer</option>
                {interviewers.map((interviewer) => (
                  <option key={interviewer} value={interviewer}>{interviewer}</option>
                ))}
              </select>
              {errors.interviewer && <p className="text-red-500 text-xs mt-1">{errors.interviewer}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Backup Interviewer</label>
              <select
                value={formData.backupInterviewer}
                onChange={(e) => handleInputChange('backupInterviewer', e.target.value)}
                className="w-full px-3 py-2 border border-slate-200 dark:border-slate-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
              >
                <option value="">Select Backup Interviewer</option>
                {interviewers.map((interviewer) => (
                  <option key={interviewer} value={interviewer}>{interviewer}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Location Details */}
        <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Location Details</h3>
          <div className="space-y-6">
            {formData.location === 'office' && (
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Venue *
                </label>
                <select
                  value={formData.venue}
                  onChange={(e) => handleInputChange('venue', e.target.value)}
                  className={`w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 ${
                    errors.venue ? 'border-red-500' : 'border-slate-200 dark:border-slate-600'
                  } bg-white dark:bg-slate-700 text-slate-900 dark:text-white`}
                >
                  <option value="">Select Venue</option>
                  {venues.map((venue) => (
                    <option key={venue} value={venue}>{venue}</option>
                  ))}
                </select>
                {errors.venue && <p className="text-red-500 text-xs mt-1">{errors.venue}</p>}
              </div>
            )}

            {formData.location === 'online' && (
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Meeting Link *
                </label>
                <input
                  type="url"
                  value={formData.meetingLink}
                  onChange={(e) => handleInputChange('meetingLink', e.target.value)}
                  className={`w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 ${
                    errors.meetingLink ? 'border-red-500' : 'border-slate-200 dark:border-slate-600'
                  } bg-white dark:bg-slate-700 text-slate-900 dark:text-white`}
                  placeholder="https://meet.google.com/abc-def-ghi"
                />
                {errors.meetingLink && <p className="text-red-500 text-xs mt-1">{errors.meetingLink}</p>}
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Address</label>
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-slate-400" />
                <span className="text-sm text-slate-900 dark:text-white">{formData.address}</span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Instructions</label>
              <textarea
                value={formData.instructions}
                onChange={(e) => handleInputChange('instructions', e.target.value)}
                rows={3}
                className="w-full px-3 py-2 border border-slate-200 dark:border-slate-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
                placeholder="Please bring your original certificates and ID proof"
              />
            </div>
          </div>
        </div>

        {/* Notification Settings */}
        <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Notification Settings</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className="flex items-center space-x-3">
              <input
                type="checkbox"
                checked={formData.sendEmailToCandidate}
                onChange={(e) => handleInputChange('sendEmailToCandidate', e.target.checked)}
                className="rounded border-slate-300 dark:border-slate-600"
              />
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-slate-400" />
                <span className="text-sm text-slate-700 dark:text-slate-300">Send email to candidate</span>
              </div>
            </label>

            <label className="flex items-center space-x-3">
              <input
                type="checkbox"
                checked={formData.sendEmailToInterviewer}
                onChange={(e) => handleInputChange('sendEmailToInterviewer', e.target.checked)}
                className="rounded border-slate-300 dark:border-slate-600"
              />
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-slate-400" />
                <span className="text-sm text-slate-700 dark:text-slate-300">Send email to interviewer</span>
              </div>
            </label>

            <label className="flex items-center space-x-3">
              <input
                type="checkbox"
                checked={formData.sendSMSToCandidate}
                onChange={(e) => handleInputChange('sendSMSToCandidate', e.target.checked)}
                className="rounded border-slate-300 dark:border-slate-600"
              />
              <div className="flex items-center space-x-2">
                <MessageSquare className="w-4 h-4 text-slate-400" />
                <span className="text-sm text-slate-700 dark:text-slate-300">Send SMS to candidate</span>
              </div>
            </label>

            <label className="flex items-center space-x-3">
              <input
                type="checkbox"
                checked={formData.sendCalendarInvite}
                onChange={(e) => handleInputChange('sendCalendarInvite', e.target.checked)}
                className="rounded border-slate-300 dark:border-slate-600"
              />
              <div className="flex items-center space-x-2">
                <Calendar className="w-4 h-4 text-slate-400" />
                <span className="text-sm text-slate-700 dark:text-slate-300">Send calendar invite</span>
              </div>
            </label>

            <label className="flex items-center space-x-3">
              <input
                type="checkbox"
                checked={formData.sendReminder24Hours}
                onChange={(e) => handleInputChange('sendReminder24Hours', e.target.checked)}
                className="rounded border-slate-300 dark:border-slate-600"
              />
              <div className="flex items-center space-x-2">
                <Clock3 className="w-4 h-4 text-slate-400" />
                <span className="text-sm text-slate-700 dark:text-slate-300">Send reminder 24 hours before</span>
              </div>
            </label>

            <label className="flex items-center space-x-3">
              <input
                type="checkbox"
                checked={formData.sendReminder2Hours}
                onChange={(e) => handleInputChange('sendReminder2Hours', e.target.checked)}
                className="rounded border-slate-300 dark:border-slate-600"
              />
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4 text-slate-400" />
                <span className="text-sm text-slate-700 dark:text-slate-300">Send reminder 2 hours before</span>
              </div>
            </label>
          </div>
        </div>

        {/* Interview Agenda */}
        <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Interview Agenda</h3>
          <div className="space-y-3">
            {formData.agenda.map((item, index) => (
              <div key={index} className="flex items-center space-x-2">
                <input
                  type="text"
                  value={item}
                  onChange={(e) => handleArrayChange('agenda', index, e.target.value)}
                  className="flex-1 px-3 py-2 border border-slate-200 dark:border-slate-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
                  placeholder="e.g., Introduction and company overview (10 minutes)"
                />
                {formData.agenda.length > 1 && (
                  <button
                    onClick={() => removeArrayItem('agenda', index)}
                    className="p-2 text-red-500 hover:text-red-700 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            ))}
            <button
              onClick={() => addArrayItem('agenda')}
              className="flex items-center space-x-2 text-blue-600 hover:text-blue-700 text-sm font-medium"
            >
              <Plus className="w-4 h-4" />
              <span>Add Agenda Item</span>
            </button>
          </div>
        </div>

        {/* Send Options */}
        <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Send Options</h3>
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => handleSave('draft')}
              disabled={isSaving}
              className="flex items-center space-x-2 px-6 py-3 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-600 transition-colors disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              Save Draft
            </button>
            
            <button 
              onClick={() => handleSave('preview')}
              className="flex items-center space-x-2 px-6 py-3 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-600 transition-colors"
            >
              <Eye className="w-4 h-4" />
              Preview Email
            </button>
            
            <button 
              onClick={() => handleSave('schedule')}
              disabled={isSaving}
              className="flex items-center space-x-2 px-6 py-3 bg-purple-600 text-white rounded-lg text-sm font-medium hover:bg-purple-700 transition-colors disabled:opacity-50"
            >
              <Send className="w-4 h-4" />
              {isSaving ? 'Scheduling...' : 'Send & Schedule'}
            </button>
            
            <button className="flex items-center space-x-2 px-6 py-3 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-600 transition-colors">
              <Calendar className="w-4 h-4" />
              Add to Calendar
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

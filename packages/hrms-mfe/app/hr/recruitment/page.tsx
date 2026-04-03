'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import BackButton from '@/components/BackButton'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Users, 
  Briefcase, 
  Calendar,
  MapPin,
  DollarSign,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  Plus,
  Search,
  Filter,
  Download,
  Eye,
  Edit,
  Trash2,
  User,
  Mail,
  Phone,
  FileText,
  Star
} from 'lucide-react'

type RecruitmentJob = {
  id: string | number
  status?: string
  applications?: number
  hired?: number
  [key: string]: unknown
}

export default function RecruitmentManagementPage() {
  const [jobs, setJobs] = useState<RecruitmentJob[]>([])
  const [candidates, setCandidates] = useState<Record<string, unknown>[]>([])
  const [interviews, setInterviews] = useState<Record<string, unknown>[]>([])
  const [loading, setLoading] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')

  useEffect(() => {
    const fetchRecruitmentData = async () => {
      setLoading(true)
      try {
        // Try to fetch jobs, candidates, and interviews from API
        // If APIs don't exist yet, show empty state
        const { apiClient } = await import('@etelios/shared/lib/api-client')
        const [jobsResponse, candidatesResponse, interviewsResponse] = await Promise.all([
          apiClient.get('/api/hr/recruitment/jobs').catch(() => ({ data: null })),
          apiClient.get('/api/hr/recruitment/candidates').catch(() => ({ data: null })),
          apiClient.get('/api/hr/recruitment/interviews').catch(() => ({ data: null }))
        ])
        const jobsResult = { success: !!jobsResponse.data, data: jobsResponse.data }
        const candidatesResult = { success: !!candidatesResponse.data, data: candidatesResponse.data }
        const interviewsResult = { success: !!interviewsResponse.data, data: interviewsResponse.data }
        
        if (jobsResult.success && jobsResult.data) {
          setJobs(Array.isArray(jobsResult.data) ? jobsResult.data : [])
        } else {
          setJobs([])
        }

        if (candidatesResult.success && candidatesResult.data) {
          setCandidates(Array.isArray(candidatesResult.data) ? candidatesResult.data : [])
        } else {
          setCandidates([])
        }

        if (interviewsResult.success && interviewsResult.data) {
          setInterviews(Array.isArray(interviewsResult.data) ? interviewsResult.data : [])
        } else {
          setInterviews([])
        }
      } catch (error) {
        console.error('Error loading recruitment data:', error)
        setJobs([])
        setCandidates([])
        setInterviews([])
      } finally {
        setLoading(false)
      }
    }

    fetchRecruitmentData()
  }, [])

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'ACTIVE': return { bg: 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400', icon: CheckCircle }
      case 'CLOSED': return { bg: 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-400', icon: XCircle }
      case 'SHORTLISTED': return { bg: 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-400', icon: CheckCircle }
      case 'INTERVIEWED': return { bg: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-400', icon: Clock }
      case 'REJECTED': return { bg: 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-400', icon: XCircle }
      case 'SCHEDULED': return { bg: 'bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-400', icon: Calendar }
      case 'COMPLETED': return { bg: 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400', icon: CheckCircle }
      default: return { bg: 'bg-gray-100 dark:bg-gray-900/30 text-gray-800 dark:text-gray-400', icon: AlertCircle }
    }
  }

  const handleViewJob = (job: any) => {
    }

  const handleEditJob = (job: any) => {
    }

  const handleDeleteJob = (job: any) => {
    if (confirm('Are you sure you want to delete this job posting?')) {
      setJobs(jobs.filter(j => j.id !== job.id))
    }
  }

  const handleViewCandidate = (candidate: any) => {
    }

  const handleScheduleInterview = (candidate: any) => {
    }

  const handleRejectCandidate = (candidate: any) => {
    }

  const handleHireCandidate = (candidate: any) => {
    }

  const totalJobs = jobs.length
  const activeJobs = jobs.filter(j => j.status === 'ACTIVE').length
  const totalApplications = jobs.reduce((sum, job) => sum + (job.applications ?? 0), 0)
  const totalHired = jobs.reduce((sum, job) => sum + (job.hired ?? 0), 0)

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-4">
          <div className="flex items-center gap-4">
            <BackButton href="/" label="Back to HR Dashboard" />
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">Recruitment Management</h1>
              <p className="text-gray-600 dark:text-gray-300 mt-1">Complete recruitment and hiring system</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Link href="/recruitment/jobs/create">
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Create Job Posting
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}
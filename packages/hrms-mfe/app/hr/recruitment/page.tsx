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

export default function RecruitmentManagementPage() {
  const [jobs, setJobs] = useState([])
  const [candidates, setCandidates] = useState([])
  const [interviews, setInterviews] = useState([])
  const [loading, setLoading] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')

  // Mock data for demonstration
  const mockJobs = [
    {
      id: '1',
      title: 'Store Manager',
      department: 'Sales',
      location: 'Mumbai Central',
      type: 'Full-time',
      experience: '3-5 years',
      salary: '₹8-12 LPA',
      status: 'ACTIVE',
      postedDate: '2024-01-15',
      applications: 25,
      interviews: 8,
      hired: 0
    },
    {
      id: '2',
      title: 'Optometrist',
      department: 'Medical',
      location: 'Delhi NCR',
      type: 'Full-time',
      experience: '2-4 years',
      salary: '₹6-10 LPA',
      status: 'ACTIVE',
      postedDate: '2024-01-12',
      applications: 18,
      interviews: 5,
      hired: 0
    },
    {
      id: '3',
      title: 'Lab Technician',
      department: 'Technical',
      location: 'Bangalore Central',
      type: 'Full-time',
      experience: '1-3 years',
      salary: '₹4-7 LPA',
      status: 'CLOSED',
      postedDate: '2024-01-08',
      applications: 32,
      interviews: 12,
      hired: 1
    }
  ]

  const mockCandidates = [
    {
      id: '1',
      name: 'Rajesh Kumar',
      email: 'rajesh.kumar@email.com',
      phone: '+91 98765 43210',
      position: 'Store Manager',
      experience: '4 years',
      currentCompany: 'Reliance Retail',
      status: 'SHORTLISTED',
      appliedDate: '2024-01-16',
      resume: 'rajesh_kumar_resume.pdf',
      skills: ['Team Management', 'Sales', 'Customer Service'],
      rating: 4.5
    },
    {
      id: '2',
      name: 'Priya Sharma',
      email: 'priya.sharma@email.com',
      phone: '+91 98765 43211',
      position: 'Optometrist',
      experience: '3 years',
      currentCompany: 'Titan Eye+',
      status: 'INTERVIEWED',
      appliedDate: '2024-01-14',
      resume: 'priya_sharma_resume.pdf',
      skills: ['Optometry', 'Patient Care', 'Diagnosis'],
      rating: 4.8
    },
    {
      id: '3',
      name: 'Amit Patel',
      email: 'amit.patel@email.com',
      phone: '+91 98765 43212',
      position: 'Lab Technician',
      experience: '2 years',
      currentCompany: 'Lenskart',
      status: 'REJECTED',
      appliedDate: '2024-01-10',
      resume: 'amit_patel_resume.pdf',
      skills: ['Lab Testing', 'Quality Control', 'Equipment Maintenance'],
      rating: 3.2
    }
  ]

  const mockInterviews = [
    {
      id: '1',
      candidateName: 'Rajesh Kumar',
      position: 'Store Manager',
      interviewer: 'HR Manager',
      scheduledDate: '2024-01-20',
      time: '10:00 AM',
      type: 'Technical',
      status: 'SCHEDULED',
      location: 'Mumbai Office'
    },
    {
      id: '2',
      candidateName: 'Priya Sharma',
      position: 'Optometrist',
      interviewer: 'Medical Director',
      scheduledDate: '2024-01-18',
      time: '2:00 PM',
      type: 'HR',
      status: 'COMPLETED',
      location: 'Delhi Office'
    }
  ]

  useEffect(() => {
    setJobs(mockJobs)
    setCandidates(mockCandidates)
    setInterviews(mockInterviews)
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
    console.log('View job:', job)
  }

  const handleEditJob = (job: any) => {
    console.log('Edit job:', job)
  }

  const handleDeleteJob = (job: any) => {
    if (confirm('Are you sure you want to delete this job posting?')) {
      setJobs(jobs.filter(j => j.id !== job.id))
    }
  }

  const handleViewCandidate = (candidate: any) => {
    console.log('View candidate:', candidate)
  }

  const handleScheduleInterview = (candidate: any) => {
    console.log('Schedule interview for:', candidate)
  }

  const handleRejectCandidate = (candidate: any) => {
    console.log('Reject candidate:', candidate)
  }

  const handleHireCandidate = (candidate: any) => {
    console.log('Hire candidate:', candidate)
  }

  const totalJobs = jobs.length
  const activeJobs = jobs.filter(j => j.status === 'ACTIVE').length
  const totalApplications = jobs.reduce((sum, job) => sum + job.applications, 0)
  const totalHired = jobs.reduce((sum, job) => sum + job.hired, 0)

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
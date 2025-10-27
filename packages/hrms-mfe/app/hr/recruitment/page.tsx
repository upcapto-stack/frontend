'use client'

import React, { useState, useEffect } from 'react'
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
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white">Recruitment Management</h1>
            <p className="text-gray-200 mt-1">Complete recruitment and hiring system</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
            <Button size="sm">
              <Plus className="h-4 w-4 mr-2" />
              Post New Job
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardContent className="p-6">
              <div className="flex items-center">
                <Briefcase className="h-8 w-8 text-blue-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-300">Total Jobs</p>
                  <p className="text-2xl font-bold text-white">{totalJobs}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardContent className="p-6">
              <div className="flex items-center">
                <CheckCircle className="h-8 w-8 text-green-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-300">Active Jobs</p>
                  <p className="text-2xl font-bold text-white">{activeJobs}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardContent className="p-6">
              <div className="flex items-center">
                <Users className="h-8 w-8 text-orange-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-300">Total Applications</p>
                  <p className="text-2xl font-bold text-white">{totalApplications}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardContent className="p-6">
              <div className="flex items-center">
                <Star className="h-8 w-8 text-purple-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-300">Hired</p>
                  <p className="text-2xl font-bold text-white">{totalHired}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filters */}
        <Card className="bg-white/10 backdrop-blur-sm border-white/20">
          <CardContent className="p-6">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <Input
                    placeholder="Search jobs, candidates, or positions..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 bg-white/20 border-white/30 text-white placeholder-gray-400"
                  />
                </div>
              </div>
              <div className="flex gap-2">
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="px-4 py-2 border border-white/30 rounded-lg bg-white/20 text-white"
                >
                  <option value="all">All Status</option>
                  <option value="ACTIVE">Active</option>
                  <option value="CLOSED">Closed</option>
                </select>
                <Button variant="outline">
                  <Filter className="h-4 w-4 mr-2" />
                  More Filters
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Main Content Tabs */}
        <Tabs defaultValue="jobs" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="jobs">Job Postings</TabsTrigger>
            <TabsTrigger value="candidates">Candidates</TabsTrigger>
            <TabsTrigger value="interviews">Interviews</TabsTrigger>
          </TabsList>
          
          <TabsContent value="jobs" className="space-y-4">
            <Card className="bg-white/10 backdrop-blur-sm border-white/20">
              <CardHeader>
                <CardTitle className="text-white">Job Postings</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {jobs.map((job) => {
                    const StatusIcon = getStatusBadge(job.status).icon
                    return (
                      <div key={job.id} className="bg-white/5 rounded-lg p-4 border border-white/10">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4">
                            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                              <Briefcase className="w-6 h-6 text-blue-600" />
                            </div>
                            <div>
                              <h3 className="font-semibold text-white">{job.title}</h3>
                              <div className="flex items-center space-x-4 text-sm text-gray-300">
                                <div className="flex items-center space-x-1">
                                  <MapPin className="w-3 h-3" />
                                  <span>{job.location}</span>
                                </div>
                                <div className="flex items-center space-x-1">
                                  <span>{job.department}</span>
                                </div>
                                <div className="flex items-center space-x-1">
                                  <DollarSign className="w-3 h-3" />
                                  <span>{job.salary}</span>
                                </div>
                                <div className="flex items-center space-x-1">
                                  <Calendar className="w-3 h-3" />
                                  <span>{job.postedDate}</span>
                                </div>
                              </div>
                            </div>
                          </div>
                          
                          <div className="flex items-center space-x-6">
                            <div className="text-center">
                              <p className="text-sm text-gray-300">Applications</p>
                              <p className="font-semibold text-blue-400">{job.applications}</p>
                            </div>
                            <div className="text-center">
                              <p className="text-sm text-gray-300">Interviews</p>
                              <p className="font-semibold text-green-400">{job.interviews}</p>
                            </div>
                            <div className="text-center">
                              <p className="text-sm text-gray-300">Hired</p>
                              <p className="font-semibold text-purple-400">{job.hired}</p>
                            </div>
                            
                            <div className="flex items-center space-x-2">
                              <span className={`flex items-center space-x-1 px-2 py-1 text-xs font-medium rounded-full ${getStatusBadge(job.status).bg}`}>
                                <StatusIcon className="h-3 w-3" />
                                <span>{job.status}</span>
                              </span>
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleViewJob(job)}
                              >
                                <Eye className="w-4 h-4" />
                              </Button>
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleEditJob(job)}
                              >
                                <Edit className="w-4 h-4" />
                              </Button>
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleDeleteJob(job)}
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="candidates" className="space-y-4">
            <Card className="bg-white/10 backdrop-blur-sm border-white/20">
              <CardHeader>
                <CardTitle className="text-white">Candidates</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {candidates.map((candidate) => {
                    const StatusIcon = getStatusBadge(candidate.status).icon
                    return (
                      <div key={candidate.id} className="bg-white/5 rounded-lg p-4 border border-white/10">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4">
                            <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center">
                              <User className="w-6 h-6 text-green-600" />
                            </div>
                            <div>
                              <h3 className="font-semibold text-white">{candidate.name}</h3>
                              <div className="flex items-center space-x-4 text-sm text-gray-300">
                                <div className="flex items-center space-x-1">
                                  <Mail className="w-3 h-3" />
                                  <span>{candidate.email}</span>
                                </div>
                                <div className="flex items-center space-x-1">
                                  <Phone className="w-3 h-3" />
                                  <span>{candidate.phone}</span>
                                </div>
                                <div className="flex items-center space-x-1">
                                  <Briefcase className="w-3 h-3" />
                                  <span>{candidate.position}</span>
                                </div>
                                <div className="flex items-center space-x-1">
                                  <span>{candidate.experience} exp</span>
                                </div>
                              </div>
                            </div>
                          </div>
                          
                          <div className="flex items-center space-x-6">
                            <div className="text-center">
                              <p className="text-sm text-gray-300">Rating</p>
                              <p className="font-semibold text-yellow-400">{candidate.rating}/5</p>
                            </div>
                            <div className="text-center">
                              <p className="text-sm text-gray-300">Applied</p>
                              <p className="font-semibold text-blue-400">{candidate.appliedDate}</p>
                            </div>
                            
                            <div className="flex items-center space-x-2">
                              <span className={`flex items-center space-x-1 px-2 py-1 text-xs font-medium rounded-full ${getStatusBadge(candidate.status).bg}`}>
                                <StatusIcon className="h-3 w-3" />
                                <span>{candidate.status}</span>
                              </span>
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleViewCandidate(candidate)}
                              >
                                <Eye className="w-4 h-4" />
                              </Button>
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleScheduleInterview(candidate)}
                              >
                                <Calendar className="w-4 h-4" />
                              </Button>
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleHireCandidate(candidate)}
                              >
                                <CheckCircle className="w-4 h-4" />
                              </Button>
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleRejectCandidate(candidate)}
                              >
                                <XCircle className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="interviews" className="space-y-4">
            <Card className="bg-white/10 backdrop-blur-sm border-white/20">
              <CardHeader>
                <CardTitle className="text-white">Interview Schedule</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {interviews.map((interview) => {
                    const StatusIcon = getStatusBadge(interview.status).icon
                    return (
                      <div key={interview.id} className="bg-white/5 rounded-lg p-4 border border-white/10">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4">
                            <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center">
                              <Calendar className="w-6 h-6 text-purple-600" />
                            </div>
                            <div>
                              <h3 className="font-semibold text-white">{interview.candidateName}</h3>
                              <div className="flex items-center space-x-4 text-sm text-gray-300">
                                <div className="flex items-center space-x-1">
                                  <Briefcase className="w-3 h-3" />
                                  <span>{interview.position}</span>
                                </div>
                                <div className="flex items-center space-x-1">
                                  <User className="w-3 h-3" />
                                  <span>{interview.interviewer}</span>
                                </div>
                                <div className="flex items-center space-x-1">
                                  <Clock className="w-3 h-3" />
                                  <span>{interview.scheduledDate} at {interview.time}</span>
                                </div>
                                <div className="flex items-center space-x-1">
                                  <MapPin className="w-3 h-3" />
                                  <span>{interview.location}</span>
                                </div>
                              </div>
                            </div>
                          </div>
                          
                          <div className="flex items-center space-x-6">
                            <div className="text-center">
                              <p className="text-sm text-gray-300">Type</p>
                              <p className="font-semibold text-blue-400">{interview.type}</p>
                            </div>
                            
                            <div className="flex items-center space-x-2">
                              <span className={`flex items-center space-x-1 px-2 py-1 text-xs font-medium rounded-full ${getStatusBadge(interview.status).bg}`}>
                                <StatusIcon className="h-3 w-3" />
                                <span>{interview.status}</span>
                              </span>
                              <Button 
                                variant="outline" 
                                size="sm"
                              >
                                <Eye className="w-4 h-4" />
                              </Button>
                              <Button 
                                variant="outline" 
                                size="sm"
                              >
                                <Edit className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
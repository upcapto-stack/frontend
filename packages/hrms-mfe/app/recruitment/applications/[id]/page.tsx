'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { 
  ChevronRight,
  Edit,
  Eye,
  Phone,
  Mail,
  MapPin,
  Calendar,
  Download,
  Star,
  Award,
  GraduationCap,
  Briefcase,
  FileText,
  User,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  MessageSquare,
  Send,
  CalendarDays,
  Building2,
  ExternalLink,
  Trash2,
  Plus,
  Minus,
  X
} from 'lucide-react'

interface CandidateProfile {
  id: number
  name: string
  email: string
  phone: string
  dob: string
  gender: string
  address: string
  linkedin: string
  portfolio: string
  appliedFor: string
  appliedDate: string
  expectedSalary: number
  noticePeriod: string
  availability: string
  applicationSource: string
  currentStatus: string
  nextAction: string
  assignedTo: string
  education: Array<{ degree: string; institution: string; year: string; percentage: string }>
  experience: Array<{
    position: string
    company: string
    duration: string
    description: string
    achievements: string[]
  }>
  documents: Array<{ name: string; size: string; type: string }>
  skills: Array<{ name: string; rating: number }>
  assessments: Array<{ test: string; status: string; score: string; date: string }>
}

export default function CandidateProfilePage() {
  const params = useParams()
  const [isLoading, setIsLoading] = useState(true)
  const [candidate, setCandidate] = useState<CandidateProfile | null>(null)
  const [activeTab, setActiveTab] = useState('personal')
  const [isEditing, setIsEditing] = useState(false)

  const [candidateData, setCandidateData] = useState<CandidateProfile>({
    id: 1,
    name: 'Dr. Priya Sharma',
    email: 'priya.sharma@email.com',
    phone: '+91 98765 43210',
    dob: '1990-03-15',
    gender: 'Female',
    address: '123, MG Road, Mumbai - 400001',
    linkedin: 'linkedin.com/in/priyasharma',
    portfolio: 'priyasharma.com',
    appliedFor: 'Senior Optometrist - Mumbai Central',
    appliedDate: '2024-01-15',
    expectedSalary: 550000,
    noticePeriod: '30 days',
    availability: 'Immediate',
    applicationSource: 'Company Website',
    currentStatus: 'new',
    nextAction: 'Schedule Initial Screening',
    assignedTo: 'HR Manager',
    
    education: [
      {
        degree: 'B.Optom',
        institution: 'Mumbai University',
        year: '2012',
        percentage: '85%'
      },
      {
        degree: 'M.Optom',
        institution: 'Delhi University',
        year: '2014',
        percentage: '90%'
      },
      {
        degree: 'Optometry License',
        institution: 'Maharashtra',
        year: '2012',
        percentage: 'Passed'
      },
      {
        degree: 'Advanced Contact Lens Certification',
        institution: 'Contact Lens Institute',
        year: '2015',
        percentage: 'Passed'
      }
    ],
    
    experience: [
      {
        position: 'Senior Optometrist',
        company: 'Vision Care Clinic',
        duration: '2018-2024',
        description: 'Conducted 500+ eye examinations annually. Specialized in pediatric optometry. Led team of 3 junior optometrists.',
        achievements: [
          'Increased patient satisfaction by 25%',
          'Reduced examination time by 30%',
          'Trained 5 junior optometrists'
        ]
      },
      {
        position: 'Junior Optometrist',
        company: 'Eye Care Center',
        duration: '2014-2018',
        description: 'Gained experience in comprehensive eye care. Worked with advanced diagnostic equipment.',
        achievements: [
          'Completed 1000+ eye examinations',
          'Specialized in contact lens fitting',
          'Maintained 95% patient satisfaction'
        ]
      }
    ],
    
    documents: [
      {
        name: 'Resume.pdf',
        size: '2.3 MB',
        type: 'resume'
      },
      {
        name: 'Cover Letter.pdf',
        size: '156 KB',
        type: 'cover_letter'
      },
      {
        name: 'Certificates.pdf',
        size: '1.8 MB',
        type: 'certificates'
      },
      {
        name: 'Portfolio.pdf',
        size: '3.2 MB',
        type: 'portfolio'
      }
    ],
    
    skills: [
      { name: 'Clinical Knowledge', rating: 5 },
      { name: 'Equipment Handling', rating: 4 },
      { name: 'Patient Communication', rating: 5 },
      { name: 'Problem Solving', rating: 4 },
      { name: 'Team Leadership', rating: 4 },
      { name: 'Technical Accuracy', rating: 5 }
    ],
    
    assessments: [
      {
        test: 'Optometry Knowledge Test',
        status: 'Completed',
        score: '92/100',
        date: '2024-01-16'
      },
      {
        test: 'Clinical Skills Assessment',
        status: 'Completed',
        score: '88/100',
        date: '2024-01-17'
      },
      {
        test: 'Communication Test',
        status: 'Completed',
        score: '95/100',
        date: '2024-01-18'
      },
      {
        test: 'Problem Solving Test',
        status: 'Pending',
        score: 'N/A',
        date: '2024-01-22'
      }
    ]
  })

  useEffect(() => {
    const timer = setTimeout(() => {
      setCandidate(candidateData)
      setIsLoading(false)
    }, 1000)
    return () => clearTimeout(timer)
  }, [])

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'new': return 'bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400'
      case 'screening': return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400'
      case 'interview': return 'bg-purple-100 text-purple-700 dark:bg-purple-900/20 dark:text-purple-400'
      case 'hired': return 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400'
      case 'rejected': return 'bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400'
      default: return 'bg-gray-100 text-gray-700 dark:bg-gray-900/20 dark:text-gray-400'
    }
  }

  const getAssessmentStatusColor = (status: string) => {
    switch(status) {
      case 'Completed': return 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400'
      case 'Pending': return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400'
      case 'Failed': return 'bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400'
      default: return 'bg-gray-100 text-gray-700 dark:bg-gray-900/20 dark:text-gray-400'
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-slate-600 dark:text-slate-400">Loading Candidate Profile...</p>
        </div>
      </div>
    )
  }

  if (!candidate) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <p className="text-slate-600 dark:text-slate-400">Candidate not found</p>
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
              <Link href="/recruitment/applications" className="flex items-center space-x-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">
                <ChevronRight className="w-4 h-4 rotate-180" />
                <span className="text-sm font-medium">Back to Applications</span>
              </Link>
              <div className="h-6 w-px bg-slate-300 dark:bg-slate-600"></div>
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold text-lg">
                  {candidate.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-slate-900 dark:text-white">{candidate.name}</h1>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Candidate Profile</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <button 
                onClick={() => setIsEditing(!isEditing)}
                className="flex items-center space-x-2 px-4 py-2 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-600 transition-colors"
              >
                <Edit className="w-4 h-4" />
                {isEditing ? 'Cancel Edit' : 'Edit Profile'}
              </button>
              <button 
                onClick={() => { if (candidate) window.location.href = `tel:${candidate.phone}` }}
                className="flex items-center space-x-2 px-4 py-2 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-600 transition-colors"
              >
                <Phone className="w-4 h-4" />
                Call
              </button>
              <button 
                onClick={() => { if (candidate) window.location.href = `mailto:${candidate.email}` }}
                className="flex items-center space-x-2 px-4 py-2 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-600 transition-colors"
              >
                <Mail className="w-4 h-4" />
                Email
              </button>
              <Link href={`/recruitment/interviews/schedule?candidate=${candidate?.id || ''}`} className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
                <Calendar className="w-4 h-4" />
                Schedule Interview
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6 max-w-7xl mx-auto space-y-6">
        {/* Personal Information */}
        <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Personal Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Name</label>
              <div className="flex items-center space-x-2">
                <User className="w-4 h-4 text-slate-400" />
                <span className="text-sm text-slate-900 dark:text-white">{candidate.name}</span>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Email</label>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-slate-400" />
                <span className="text-sm text-slate-900 dark:text-white">{candidate.email}</span>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Phone</label>
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-slate-400" />
                <span className="text-sm text-slate-900 dark:text-white">{candidate.phone}</span>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Date of Birth</label>
              <div className="flex items-center space-x-2">
                <Calendar className="w-4 h-4 text-slate-400" />
                <span className="text-sm text-slate-900 dark:text-white">{candidate.dob}</span>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Gender</label>
              <span className="text-sm text-slate-900 dark:text-white">{candidate.gender}</span>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Location</label>
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-slate-400" />
                <span className="text-sm text-slate-900 dark:text-white">{candidate.address}</span>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">LinkedIn</label>
              <div className="flex items-center space-x-2">
                <ExternalLink className="w-4 h-4 text-slate-400" />
                <a href={`https://${candidate.linkedin}`} className="text-sm text-blue-600 hover:text-blue-700">{candidate.linkedin}</a>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Portfolio</label>
              <div className="flex items-center space-x-2">
                <ExternalLink className="w-4 h-4 text-slate-400" />
                <a href={`https://${candidate.portfolio}`} className="text-sm text-blue-600 hover:text-blue-700">{candidate.portfolio}</a>
              </div>
            </div>
          </div>
        </div>

        {/* Application Details */}
        <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Application Details</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Applied For</label>
              <span className="text-sm text-slate-900 dark:text-white">{candidate.appliedFor}</span>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Applied Date</label>
              <span className="text-sm text-slate-900 dark:text-white">{candidate.appliedDate}</span>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Expected Salary</label>
              <span className="text-sm text-slate-900 dark:text-white">₹{candidate.expectedSalary.toLocaleString()}</span>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Notice Period</label>
              <span className="text-sm text-slate-900 dark:text-white">{candidate.noticePeriod}</span>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Availability</label>
              <span className="text-sm text-slate-900 dark:text-white">{candidate.availability}</span>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Application Source</label>
              <span className="text-sm text-slate-900 dark:text-white">{candidate.applicationSource}</span>
            </div>
          </div>
        </div>

        {/* Education & Qualifications */}
        <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Education & Qualifications</h3>
          <div className="space-y-4">
            {candidate.education.map((edu, index) => (
              <div key={index} className="flex items-center space-x-4 p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center">
                  <GraduationCap className="w-5 h-5 text-blue-600" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h4 className="font-medium text-slate-900 dark:text-white">{edu.degree}</h4>
                    <span className="text-sm text-slate-500 dark:text-slate-400">{edu.percentage}</span>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-400">{edu.institution}</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">{edu.year}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Work Experience */}
        <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Work Experience</h3>
          <div className="space-y-4">
            {candidate.experience.map((exp, index) => (
              <div key={index} className="p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center">
                    <Briefcase className="w-5 h-5 text-green-600" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-slate-900 dark:text-white">{exp.position}</h4>
                      <span className="text-sm text-slate-500 dark:text-slate-400">{exp.duration}</span>
                    </div>
                    <p className="text-sm font-medium text-slate-600 dark:text-slate-400 mb-2">{exp.company}</p>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">{exp.description}</p>
                    <div>
                      <p className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Key Achievements:</p>
                      <ul className="list-disc list-inside space-y-1">
                        {exp.achievements.map((achievement, idx) => (
                          <li key={idx} className="text-sm text-slate-600 dark:text-slate-400">{achievement}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Skills Assessment */}
        <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Skills Assessment</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {candidate.skills.map((skill, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                <span className="text-sm font-medium text-slate-900 dark:text-white">{skill.name}</span>
                <div className="flex items-center space-x-2">
                  <div className="flex space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`w-4 h-4 ${i < skill.rating ? 'text-yellow-500 fill-current' : 'text-slate-300'}`} />
                    ))}
                  </div>
                  <span className="text-sm text-slate-600 dark:text-slate-400">{skill.rating}/5</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Assessment Tests */}
        <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Assessment Tests</h3>
          <div className="space-y-3">
            {candidate.assessments.map((assessment, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center">
                    <FileText className="w-4 h-4 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-900 dark:text-white">{assessment.test}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Due: {assessment.date}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="text-sm font-medium text-slate-900 dark:text-white">{assessment.score}</span>
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${getAssessmentStatusColor(assessment.status)}`}>
                    {assessment.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Documents */}
        <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Documents</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {candidate.documents.map((doc, index) => (
              <div key={index} className="flex items-center space-x-3 p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                <div className="w-8 h-8 bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center">
                  <FileText className="w-4 h-4 text-red-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-slate-900 dark:text-white">{doc.name}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{doc.size}</p>
                </div>
                <button className="p-1 text-slate-400 hover:text-slate-600 transition-colors">
                  <Download className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Application Status & Actions */}
        <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Application Status & Actions</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Current Status</label>
              <select className="w-full px-3 py-2 border border-slate-200 dark:border-slate-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-white">
                <option value="new">New Application</option>
                <option value="screening">Screening</option>
                <option value="interview">Interview</option>
                <option value="hired">Hired</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Next Action</label>
              <select className="w-full px-3 py-2 border border-slate-200 dark:border-slate-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-white">
                <option value="schedule-screening">Schedule Initial Screening</option>
                <option value="schedule-interview">Schedule Interview</option>
                <option value="send-offer">Send Offer Letter</option>
                <option value="reject">Reject Application</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Assigned To</label>
              <select className="w-full px-3 py-2 border border-slate-200 dark:border-slate-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-white">
                <option value="hr-manager">HR Manager</option>
                <option value="hiring-manager">Hiring Manager</option>
                <option value="recruiter">Recruiter</option>
              </select>
            </div>
          </div>
          
          <div className="flex items-center space-x-4 mt-6">
            <button 
              onClick={() => { if (candidate) window.location.href = `tel:${candidate.phone}` }}
              className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
            >
              <Phone className="w-4 h-4" />
              Call Candidate
            </button>
            <button 
              onClick={() => { if (candidate) window.location.href = `mailto:${candidate.email}` }}
              className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700 transition-colors"
            >
              <Mail className="w-4 h-4" />
              Send Email
            </button>
            <Link href={`/recruitment/interviews/schedule?candidate=${candidate?.id || ''}`} className="flex items-center space-x-2 px-4 py-2 bg-purple-600 text-white rounded-lg text-sm font-medium hover:bg-purple-700 transition-colors">
              <Calendar className="w-4 h-4" />
              Schedule Interview
            </Link>
            <button 
              onClick={() => candidate && confirm(`Are you sure you want to reject ${candidate.name}?`) && alert('Application rejected')}
              className="flex items-center space-x-2 px-4 py-2 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700 transition-colors"
            >
              <XCircle className="w-4 h-4" />
              Reject
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

'use client'

import { useState, useEffect } from 'react'
import { useRouter, useParams } from 'next/navigation'
import Link from 'next/link'
import { 
  Shield, 
  ChevronRight,
  Edit,
  Trash2,
  Download,
  Share2,
  Calendar,
  Users,
  CheckCircle,
  XCircle,
  Clock,
  FileText,
  ArrowLeft,
  Loader2
} from 'lucide-react'
import { apiClient } from '@etelios/shared'
import { toDeptValue } from '@/lib/dept-utils'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { fetchCompliancePolicyById } from '@/core/api'


export default function PolicyDetailPage() {
  const router = useRouter()
  const params = useParams()
  const policyId = params?.id as string

  const [isLoading, setIsLoading] = useState(true)
  const [isDeleting, setIsDeleting] = useState(false)
  const [policy, setPolicy] = useState<any>(null)

  useEffect(() => {
    const fetchPolicy = async () => {
      try {
        setIsLoading(true)
        const response = ({ data: await fetchCompliancePolicyById(String(policyId) as any) } as any)
        const result = { success: true, data: response.data } as import('@/lib/api-utils').ApiResponse
        
        if (result.success && result.data) {
          setPolicy(result.data)
        } else {
          alert('Policy not found')
          router.push('/compliance/policies')
        }
      } catch (error) {
        console.error('Error fetching policy:', error)
        alert('Failed to fetch policy details')
        router.push('/compliance/policies')
      } finally {
        setIsLoading(false)
      }
    }

    if (policyId) {
      fetchPolicy()
    }
  }, [policyId, router])

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this policy? This action cannot be undone.')) {
      return
    }

    try {
      setIsDeleting(true)
      const response = await apiClient.delete(`/api/compliance/policies/${policyId}`)
      const result = { success: true, data: response.data } as import('@/lib/api-utils').ApiResponse

      if (result.success) {
        alert('Policy deleted successfully')
        router.push('/compliance/policies')
      } else {
        alert(result.error || 'Failed to delete policy')
      }
    } catch (error) {
      console.error('Error deleting policy:', error)
      alert('An error occurred while deleting the policy')
    } finally {
      setIsDeleting(false)
    }
  }

  const getStatusColor = (status: string) => {
    switch(status?.toUpperCase()) {
      case 'ACTIVE': return 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400'
      case 'INACTIVE': return 'bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400'
      case 'DRAFT': return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400'
      case 'ARCHIVED': return 'bg-gray-100 text-gray-700 dark:bg-gray-900/20 dark:text-gray-400'
      default: return 'bg-gray-100 text-gray-700 dark:bg-gray-900/20 dark:text-gray-400'
    }
  }

  const getComplianceLevelColor = (level: string) => {
    switch(level?.toUpperCase()) {
      case 'CRITICAL': return 'bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400'
      case 'HIGH': return 'bg-orange-100 text-orange-700 dark:bg-orange-900/20 dark:text-orange-400'
      case 'MEDIUM': return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400'
      case 'LOW': return 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400'
      default: return 'bg-gray-100 text-gray-700 dark:bg-gray-900/20 dark:text-gray-400'
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-12 w-12 animate-spin text-blue-600 mx-auto mb-4" />
          <p className="text-slate-600 dark:text-slate-400">Loading Policy Details...</p>
        </div>
      </div>
    )
  }

  if (!policy) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <p className="text-slate-600 dark:text-slate-400 mb-4">Policy not found</p>
          <Link href="/compliance/policies">
            <Button>Back to Policies</Button>
          </Link>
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
              <Link href="/compliance/policies" className="flex items-center space-x-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">
                <ChevronRight className="w-4 h-4 rotate-180" />
                <span className="text-sm font-medium">Back to Policies</span>
              </Link>
              <div className="h-6 w-px bg-slate-300 dark:bg-slate-600"></div>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center">
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-slate-900 dark:text-white">{policy.name || 'Policy Details'}</h1>
                  <p className="text-sm text-slate-600 dark:text-slate-400">View policy information and details</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <Link href={`/compliance/policies/${policyId}/edit`}>
                <Button variant="outline" className="flex items-center space-x-2">
                  <Edit className="w-4 h-4" />
                  Edit Policy
                </Button>
              </Link>
              <Button 
                variant="destructive"
                onClick={handleDelete}
                disabled={isDeleting}
                className="flex items-center space-x-2"
              >
                {isDeleting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Deleting...
                  </>
                ) : (
                  <>
                    <Trash2 className="w-4 h-4" />
                    Delete
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Policy Overview */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-2xl">{policy.name}</CardTitle>
                <CardDescription>Policy ID: {policy.id}</CardDescription>
              </div>
              <div className="flex items-center space-x-2">
                <Badge className={getStatusColor(policy.status)}>
                  {policy.status || 'Unknown'}
                </Badge>
                <Badge className={getComplianceLevelColor(policy.complianceLevel)}>
                  {policy.complianceLevel || 'Unknown'} Priority
                </Badge>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Basic Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="text-sm font-medium text-slate-600 dark:text-slate-400">Policy Type</label>
                <p className="text-lg font-semibold text-slate-900 dark:text-white mt-1">{policy.type || 'N/A'}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-slate-600 dark:text-slate-400">Department</label>
                <p className="text-lg font-semibold text-slate-900 dark:text-white mt-1">{toDeptValue(policy.department) || 'All'}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-slate-600 dark:text-slate-400">Effective Date</label>
                <p className="text-lg font-semibold text-slate-900 dark:text-white mt-1 flex items-center space-x-2">
                  <Calendar className="w-4 h-4" />
                  <span>{policy.effectiveDate || 'N/A'}</span>
                </p>
              </div>
              <div>
                <label className="text-sm font-medium text-slate-600 dark:text-slate-400">Last Updated</label>
                <p className="text-lg font-semibold text-slate-900 dark:text-white mt-1 flex items-center space-x-2">
                  <Clock className="w-4 h-4" />
                  <span>{policy.lastUpdated || 'N/A'}</span>
                </p>
              </div>
            </div>

            {/* Description */}
            {policy.description && (
              <div>
                <label className="text-sm font-medium text-slate-600 dark:text-slate-400">Description</label>
                <p className="text-slate-900 dark:text-white mt-2">{policy.description}</p>
              </div>
            )}

            {/* Policy Content */}
            {policy.content && (
              <div>
                <label className="text-sm font-medium text-slate-600 dark:text-slate-400">Policy Content</label>
                <div className="mt-2 p-4 bg-slate-50 dark:bg-slate-800 rounded-lg">
                  <div 
                    className="text-slate-900 dark:text-white prose dark:prose-invert max-w-none"
                    dangerouslySetInnerHTML={{ __html: policy.content }}
                  />
                </div>
              </div>
            )}

            {/* Statistics */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-slate-200 dark:border-slate-700">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/20 rounded-lg flex items-center justify-center">
                  <Users className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Assigned Employees</p>
                  <p className="text-xl font-bold text-slate-900 dark:text-white">{policy.assignedEmployees || 0}</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-green-100 dark:bg-green-900/20 rounded-lg flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Compliant Employees</p>
                  <p className="text-xl font-bold text-slate-900 dark:text-white">{policy.compliantEmployees || 0}</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-yellow-100 dark:bg-yellow-900/20 rounded-lg flex items-center justify-center">
                  <FileText className="w-5 h-5 text-yellow-600" />
                </div>
                <div>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Compliance Rate</p>
                  <p className="text-xl font-bold text-slate-900 dark:text-white">{policy.complianceRate || 0}%</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Actions */}
        <div className="flex items-center justify-end space-x-3">
          <Button 
            variant="outline" 
            className="flex items-center space-x-2"
            onClick={() => {
              // Generate PDF content
              const pdfContent = `
                Policy: ${policy.name}
                Policy ID: ${policy.id}
                Type: ${policy.type}
                Department: ${toDeptValue(policy.department)}
                Status: ${policy.status}
                Effective Date: ${policy.effectiveDate}
                Description: ${policy.description}
                Content: ${policy.content || 'N/A'}
              `
              const blob = new Blob([pdfContent], { type: 'text/plain' })
              const url = URL.createObjectURL(blob)
              const a = document.createElement('a')
              a.href = url
              a.download = `policy-${policy.id}.txt`
              a.click()
              URL.revokeObjectURL(url)
            }}
          >
            <Download className="w-4 h-4" />
            Download PDF
          </Button>
          <Button 
            variant="outline" 
            className="flex items-center space-x-2"
            onClick={() => {
              const shareUrl = window.location.href
              if (navigator.share) {
                navigator.share({
                  title: policy.name,
                  text: policy.description,
                  url: shareUrl
                }).catch(() => {
                  navigator.clipboard.writeText(shareUrl)
                  alert('Link copied to clipboard!')
                })
              } else {
                navigator.clipboard.writeText(shareUrl)
                alert('Link copied to clipboard!')
              }
            }}
          >
            <Share2 className="w-4 h-4" />
            Share
          </Button>
          <Link href={`/compliance/assign?policyId=${policyId}`}>
            <Button className="flex items-center space-x-2">
              <Users className="w-4 h-4" />
              Assign to Employees
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}


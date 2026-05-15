'use client'

import { useState, useEffect } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Download, Edit, CheckCircle, XCircle, Loader2, FileText } from 'lucide-react'
import Link from 'next/link'
import { apiClient } from '@etelios/shared'
import { safeFetch } from '@/lib/api-utils'
import { fetchLetterPreview } from '@/core/api'


interface Letter {
  id: string
  letterId: string
  type: string
  employeeId: string
  employeeName: string
  date: string
  status: string
  content?: string
  html?: string
  createdAt: string
  updatedAt: string
}

export default function LetterViewPage() {
  const router = useRouter()
  const params = useParams()
  const letterId = params?.id as string
  const [letter, setLetter] = useState<Letter | null>(null)
  const [loading, setLoading] = useState(true)
  const [downloading, setDownloading] = useState(false)

  useEffect(() => {
    const fetchLetter = async () => {
      if (!letterId) return

      try {
        setLoading(true)
        const result = await safeFetch<Letter>(`/api/letters/${letterId}`)
        if (result.success && result.data) {
          setLetter(result.data)
        } else {
          alert('Letter not found')
          router.push('/letters')
        }
      } catch (error) {
        console.error('Error fetching letter:', error)
        alert('Failed to load letter')
        router.push('/letters')
      } finally {
        setLoading(false)
      }
    }

    fetchLetter()
  }, [letterId, router])

  const handleDownload = async () => {
    if (!letter) return

    try {
      setDownloading(true)
      const response = ({ data: await fetchLetterPreview(String(letterId) as any) } as any)
      const result = { success: true, data: response.data } as import('@/lib/api-utils').ApiResponse
      if (result.success && result.data) {
        // In a real app, this would trigger PDF download
        // For now, we'll just show a message
        alert('Download functionality will be implemented with PDF generation')
      }
    } catch (error) {
      console.error('Error downloading letter:', error)
      alert('Failed to download letter')
    } finally {
      setDownloading(false)
    }
  }

  const getStatusBadge = (status: string) => {
    const statusConfig: Record<string, { label: string; variant: 'default' | 'secondary' | 'destructive' | 'outline' }> = {
      'DRAFT': { label: 'Draft', variant: 'outline' },
      'SUBMITTED': { label: 'Submitted', variant: 'secondary' },
      'APPROVED': { label: 'Approved', variant: 'default' },
      'REJECTED': { label: 'Rejected', variant: 'destructive' }
    }

    const config = statusConfig[status] || { label: status, variant: 'outline' as const }
    return <Badge variant={config.variant}>{config.label}</Badge>
  }

  const getTypeLabel = (type: string) => {
    const types: Record<string, string> = {
      'APPOINTMENT': 'Appointment Letter',
      'TRANSFER': 'Transfer Letter',
      'PROMOTION': 'Promotion Letter',
      'TERMINATION': 'Termination Letter',
      'EXPERIENCE': 'Experience Certificate',
      'SALARY': 'Salary Certificate',
      'LEAVE': 'Leave Letter',
      'WARNING': 'Warning Letter'
    }
    return types[type] || type
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-teal-50 to-slate-50 dark:from-slate-900 dark:via-blue-900 dark:to-teal-900 p-6">
        <div className="max-w-4xl mx-auto flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <Loader2 className="h-8 w-8 animate-spin text-blue-600 mx-auto mb-4" />
            <p className="text-gray-600 dark:text-gray-400">Loading letter...</p>
          </div>
        </div>
      </div>
    )
  }

  if (!letter) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-teal-50 to-slate-50 dark:from-slate-900 dark:via-blue-900 dark:to-teal-900 p-6">
        <div className="max-w-4xl mx-auto">
          <Link href="/letters">
            <Button variant="outline" className="mb-4">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Letters
            </Button>
          </Link>
          <Card>
            <CardContent className="p-8 text-center">
              <p className="text-gray-600 dark:text-gray-400">Letter not found</p>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-teal-50 to-slate-50 dark:from-slate-900 dark:via-blue-900 dark:to-teal-900 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <Link href="/letters">
            <Button variant="outline" className="mb-4">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Letters
            </Button>
          </Link>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">{getTypeLabel(letter.type)}</h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                {letter.employeeName} • {new Date(letter.date).toLocaleDateString()}
              </p>
            </div>
            <div className="flex gap-2">
              {getStatusBadge(letter.status)}
              {letter.status === 'DRAFT' && (
                <Button
                  variant="outline"
                  onClick={() => router.push(`/letters/${letterId}/edit`)}
                >
                  <Edit className="h-4 w-4 mr-2" />
                  Edit
                </Button>
              )}
              <Button
                variant="outline"
                onClick={handleDownload}
                disabled={downloading}
              >
                {downloading ? (
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                ) : (
                  <Download className="h-4 w-4 mr-2" />
                )}
                Download
              </Button>
            </div>
          </div>
        </div>

        {/* Letter Content */}
        <Card>
          <CardHeader>
            <CardTitle>Letter Details</CardTitle>
            <CardDescription>Letter ID: {letter.letterId || letter.id}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Type</p>
                  <p className="text-lg font-semibold">{getTypeLabel(letter.type)}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Status</p>
                  <div className="mt-1">{getStatusBadge(letter.status)}</div>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Employee</p>
                  <p className="text-lg font-semibold">{letter.employeeName}</p>
                  <p className="text-sm text-gray-500">{letter.employeeId}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Date</p>
                  <p className="text-lg font-semibold">{new Date(letter.date).toLocaleDateString()}</p>
                </div>
              </div>

              {letter.html ? (
                <div 
                  className="mt-6 p-6 border rounded-lg bg-white dark:bg-gray-800"
                  dangerouslySetInnerHTML={{ __html: letter.html }}
                />
              ) : letter.content ? (
                <div className="mt-6 p-6 border rounded-lg bg-white dark:bg-gray-800">
                  <pre className="whitespace-pre-wrap text-gray-900 dark:text-white">{letter.content}</pre>
                </div>
              ) : (
                <div className="mt-6 p-6 border rounded-lg bg-white dark:bg-gray-800 text-center text-gray-500 dark:text-gray-400">
                  <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>Letter content will be generated here</p>
                </div>
              )}

              <div className="mt-6 pt-6 border-t">
                <div className="grid grid-cols-2 gap-4 text-sm text-gray-500 dark:text-gray-400">
                  <div>
                    <p>Created: {new Date(letter.createdAt).toLocaleString()}</p>
                  </div>
                  <div>
                    <p>Last Updated: {new Date(letter.updatedAt).toLocaleString()}</p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}


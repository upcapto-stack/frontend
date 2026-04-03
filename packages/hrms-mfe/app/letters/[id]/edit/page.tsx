'use client'

import { useState, useEffect } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Save, Loader2, FileText } from 'lucide-react'
import Link from 'next/link'
import { apiClient } from '@etelios/shared'
import { safeFetch } from '@/lib/api-utils'

interface Letter {
  id: string
  letterId: string
  type: string
  employeeId: string
  employeeName: string
  date: string
  status: string
  content?: string
  additionalInfo?: string
}

export default function LetterEditPage() {
  const router = useRouter()
  const params = useParams()
  const letterId = params?.id as string
  const [letter, setLetter] = useState<Letter | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [formData, setFormData] = useState({
    date: '',
    content: '',
    additionalInfo: ''
  })
  const [errors, setErrors] = useState<Record<string, string>>({})

  useEffect(() => {
    const fetchLetter = async () => {
      if (!letterId) return

      try {
        setLoading(true)
        const result = await safeFetch<Letter>(`/api/letters/${letterId}`)
        if (result.success && result.data) {
          const letterData = result.data
          setLetter(letterData)
          setFormData({
            date: letterData.date || '',
            content: letterData.content || '',
            additionalInfo: letterData.additionalInfo || ''
          })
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

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }))
    }
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!letter) return

    setSaving(true)
    try {
      const response = await apiClient.put(`/api/letters/${letterId}`, {
        ...letter,
        ...formData
      })
      const result = { success: true, data: response.data } as import('@/lib/api-utils').ApiResponse

      if (result.success) {
        alert('Letter updated successfully')
        router.push(`/letters/${letterId}`)
      } else {
        alert(result.error || 'Failed to update letter')
      }
    } catch (error) {
      console.error('Error updating letter:', error)
      alert('An error occurred while updating the letter')
    } finally {
      setSaving(false)
    }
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
          <Link href={`/letters/${letterId}`}>
            <Button variant="outline" className="mb-4">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Letter
            </Button>
          </Link>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Edit {getTypeLabel(letter.type)}
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            {letter.employeeName} • Letter ID: {letter.letterId || letter.id}
          </p>
        </div>

        {/* Edit Form */}
        <Card>
          <CardHeader>
            <CardTitle>Letter Details</CardTitle>
            <CardDescription>Update the letter information</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSave}>
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Type</Label>
                    <p className="text-lg font-semibold mt-1">{getTypeLabel(letter.type)}</p>
                  </div>
                  <div>
                    <Label>Employee</Label>
                    <p className="text-lg font-semibold mt-1">{letter.employeeName}</p>
                    <p className="text-sm text-gray-500">{letter.employeeId}</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="date">Date <span className="text-red-500">*</span></Label>
                  <Input
                    id="date"
                    type="date"
                    value={formData.date}
                    onChange={(e) => handleInputChange('date', e.target.value)}
                    className={errors.date ? 'border-red-500' : ''}
                    required
                  />
                  {errors.date && <p className="text-sm text-red-500">{errors.date}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="content">Letter Content</Label>
                  <Textarea
                    id="content"
                    value={formData.content}
                    onChange={(e) => handleInputChange('content', e.target.value)}
                    placeholder="Enter letter content..."
                    rows={12}
                    className="font-mono text-sm"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="additionalInfo">Additional Information</Label>
                  <Textarea
                    id="additionalInfo"
                    value={formData.additionalInfo}
                    onChange={(e) => handleInputChange('additionalInfo', e.target.value)}
                    placeholder="Enter any additional information..."
                    rows={4}
                  />
                </div>

                <div className="flex justify-end gap-2 pt-4 border-t">
                  <Link href={`/letters/${letterId}`}>
                    <Button type="button" variant="outline" disabled={saving}>
                      Cancel
                    </Button>
                  </Link>
                  <Button type="submit" disabled={saving}>
                    {saving ? (
                      <>
                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                        Saving...
                      </>
                    ) : (
                      <>
                        <Save className="h-4 w-4 mr-2" />
                        Save Changes
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}


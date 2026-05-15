'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { apiClient } from '@etelios/shared'
import { fetchHrStatutoryForm16ByYear, fetchHrStatutoryForm16List } from '@/core/api'
import { 

  Download, 
  ArrowLeft,
  Loader2,
  Calendar,
  FileText,
  CheckCircle,
  Clock
} from 'lucide-react'

interface Form16 {
  id: string
  financialYear: string
  assessmentYear: string
  status: 'available' | 'generating' | 'pending'
  fileName?: string
  downloadUrl?: string
  generatedAt?: string
  employeeName: string
  pan: string
  employerName: string
  employerTAN: string
}

export default function Form16Page() {
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [form16List, setForm16List] = useState<Form16[]>([])
  const [selectedYear, setSelectedYear] = useState<string>('')

  useEffect(() => {
    fetchForm16List()
  }, [])

  const fetchForm16List = async () => {
    try {
      setLoading(true)
      const response = ({ data: await fetchHrStatutoryForm16List() } as any)
      const result = response.data
      
      if (result) {
        const data = Array.isArray(result) ? result : (result.data || [])
        setForm16List(data)
        if (data.length > 0 && !selectedYear) {
          setSelectedYear(data[0].financialYear)
        }
      } else {
        // Mock data
        setForm16List([
          {
            id: '1',
            financialYear: '2023-2024',
            assessmentYear: '2024-2025',
            status: 'available',
            fileName: 'Form16_2023-24.pdf',
            downloadUrl: '#',
            generatedAt: '2024-04-01',
            employeeName: 'John Doe',
            pan: 'ABCDE1234F',
            employerName: 'Company Name',
            employerTAN: 'TAN123456'
          },
          {
            id: '2',
            financialYear: '2022-2023',
            assessmentYear: '2023-2024',
            status: 'available',
            fileName: 'Form16_2022-23.pdf',
            downloadUrl: '#',
            generatedAt: '2023-04-01',
            employeeName: 'John Doe',
            pan: 'ABCDE1234F',
            employerName: 'Company Name',
            employerTAN: 'TAN123456'
          }
        ])
        setSelectedYear('2023-2024')
      }
    } catch (error) {
      console.error('Error fetching Form-16:', error)
      // Mock data on error
      setForm16List([
        {
          id: '1',
          financialYear: '2023-2024',
          assessmentYear: '2024-2025',
          status: 'available',
          fileName: 'Form16_2023-24.pdf',
          downloadUrl: '#',
          generatedAt: '2024-04-01',
          employeeName: 'John Doe',
          pan: 'ABCDE1234F',
          employerName: 'Company Name',
          employerTAN: 'TAN123456'
        }
      ])
      setSelectedYear('2023-2024')
    } finally {
      setLoading(false)
    }
  }

  const selectedForm16 = form16List.find(f => f.financialYear === selectedYear)

  const handleDownload = async (form16: Form16) => {
    if (form16.downloadUrl && form16.downloadUrl !== '#') {
      window.open(form16.downloadUrl, '_blank')
    } else {
      // Try to generate/download
      try {
        const response = ({ data: await fetchHrStatutoryForm16ByYear(String(form16.financialYear) as any) } as any)
        const result = response.data
        if (result && result.downloadUrl) {
          window.open(result.downloadUrl, '_blank')
        } else {
          alert('Form-16 is being generated. Please try again later.')
        }
      } catch (error) {
        alert('Error downloading Form-16. Please contact HR.')
      }
    }
  }

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => router.push('/statutory/my-documents')}
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                Form-16
              </h1>
              <p className="text-gray-500 dark:text-gray-400 mt-1">
                Download your Form-16 for income tax filing
              </p>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center items-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-blue-500" />
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Year Selection */}
            <Card>
              <CardHeader>
                <CardTitle>Select Financial Year</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {form16List.map((form16) => (
                    <button
                      key={form16.id}
                      onClick={() => setSelectedYear(form16.financialYear)}
                      className={`w-full text-left p-3 rounded-lg border-2 transition-colors ${
                        selectedYear === form16.financialYear
                          ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                          : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-semibold">{form16.financialYear}</p>
                          <p className="text-sm text-gray-500">AY: {form16.assessmentYear}</p>
                        </div>
                        <Badge variant={form16.status === 'available' ? 'default' : 'secondary'}>
                          {form16.status}
                        </Badge>
                      </div>
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Form-16 Details */}
            {selectedForm16 && (
              <Card className="lg:col-span-2">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>Form-16 Details</CardTitle>
                    {selectedForm16.status === 'available' && (
                      <Button onClick={() => handleDownload(selectedForm16)}>
                        <Download className="h-4 w-4 mr-2" />
                        Download Form-16
                      </Button>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold mb-4">Financial Year: {selectedForm16.financialYear}</h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Assessment Year</p>
                        <p className="font-semibold">{selectedForm16.assessmentYear}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Status</p>
                        <Badge variant={selectedForm16.status === 'available' ? 'default' : 'secondary'}>
                          {selectedForm16.status}
                        </Badge>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Employee Name</p>
                        <p className="font-semibold">{selectedForm16.employeeName}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">PAN</p>
                        <p className="font-semibold">{selectedForm16.pan}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Employer Name</p>
                        <p className="font-semibold">{selectedForm16.employerName}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Employer TAN</p>
                        <p className="font-semibold">{selectedForm16.employerTAN}</p>
                      </div>
                    </div>
                  </div>

                  {selectedForm16.generatedAt && (
                    <div className="flex items-center space-x-2 text-sm text-gray-500">
                      <Calendar className="h-4 w-4" />
                      <span>Generated on: {new Date(selectedForm16.generatedAt).toLocaleDateString()}</span>
                    </div>
                  )}

                  {selectedForm16.status === 'generating' && (
                    <div className="flex items-center space-x-2 text-blue-600">
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Form-16 is being generated. Please check back later.</span>
                    </div>
                  )}

                  {selectedForm16.status === 'pending' && (
                    <div className="flex items-center space-x-2 text-orange-600">
                      <Clock className="h-4 w-4" />
                      <span>Form-16 is pending. Please contact HR for more information.</span>
                    </div>
                  )}

                  <div className="pt-4 border-t">
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      <strong>Note:</strong> Form-16 is required for filing your income tax return. 
                      Download and keep a copy for your records.
                    </p>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        )}
      </div>
    </AppLayout>
  )
}


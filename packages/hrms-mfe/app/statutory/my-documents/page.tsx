'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { safeFetch } from '@/lib/api-utils'
import { 
  FileText, 
  Download, 
  Eye,
  ArrowLeft,
  Search,
  Filter,
  Loader2,
  Calendar,
  Shield
} from 'lucide-react'

interface StatutoryDocument {
  id: string
  type: 'form16' | 'payslip' | 'pf_statement' | 'esi_statement' | 'tds_certificate'
  title: string
  period: string
  year?: string
  fileName: string
  fileUrl?: string
  downloadUrl?: string
  createdAt: string
  status: 'available' | 'pending' | 'generating'
}

export default function MyStatutoryDocumentsPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [documents, setDocuments] = useState<StatutoryDocument[]>([])
  const [filteredDocuments, setFilteredDocuments] = useState<StatutoryDocument[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [typeFilter, setTypeFilter] = useState<string>('all')
  const [yearFilter, setYearFilter] = useState<string>('all')

  useEffect(() => {
    fetchDocuments()
  }, [])

  useEffect(() => {
    filterDocuments()
  }, [documents, searchTerm, typeFilter, yearFilter])

  const fetchDocuments = async () => {
    try {
      setLoading(true)
      const result = await safeFetch('/api/hr/statutory/my-documents')
      
      if (result.success && result.data) {
        const docsData = Array.isArray(result.data) ? result.data : []
        setDocuments(docsData)
      } else {
        // Fallback to mock data
        setDocuments([
          {
            id: '1',
            type: 'form16',
            title: 'Form-16 for FY 2023-24',
            period: '2023-2024',
            year: '2024',
            fileName: 'Form16_2023-24.pdf',
            downloadUrl: '#',
            createdAt: '2024-04-01',
            status: 'available'
          },
          {
            id: '2',
            type: 'payslip',
            title: 'Payslip - March 2024',
            period: '2024-03',
            fileName: 'Payslip_March_2024.pdf',
            downloadUrl: '#',
            createdAt: '2024-03-31',
            status: 'available'
          },
          {
            id: '3',
            type: 'pf_statement',
            title: 'PF Statement - Q1 2024',
            period: '2024-Q1',
            fileName: 'PF_Statement_Q1_2024.pdf',
            downloadUrl: '#',
            createdAt: '2024-04-01',
            status: 'available'
          }
        ])
      }
    } catch (error) {
      console.error('Error fetching documents:', error)
      // Use mock data on error
      setDocuments([
        {
          id: '1',
          type: 'form16',
          title: 'Form-16 for FY 2023-24',
          period: '2023-2024',
          year: '2024',
          fileName: 'Form16_2023-24.pdf',
          downloadUrl: '#',
          createdAt: '2024-04-01',
          status: 'available'
        }
      ])
    } finally {
      setLoading(false)
    }
  }

  const filterDocuments = () => {
    let filtered = [...documents]

    if (searchTerm) {
      filtered = filtered.filter(doc => 
        doc.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doc.period.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    if (typeFilter !== 'all') {
      filtered = filtered.filter(doc => doc.type === typeFilter)
    }

    if (yearFilter !== 'all') {
      filtered = filtered.filter(doc => doc.year === yearFilter || doc.period.includes(yearFilter))
    }

    setFilteredDocuments(filtered)
  }

  const getTypeLabel = (type: string) => {
    const typeMap: Record<string, string> = {
      form16: 'Form-16',
      payslip: 'Payslip',
      pf_statement: 'PF Statement',
      esi_statement: 'ESI Statement',
      tds_certificate: 'TDS Certificate'
    }
    return typeMap[type] || type
  }

  const getTypeIcon = (type: string) => {
    return <FileText className="h-5 w-5" />
  }

  const handleDownload = (doc: StatutoryDocument) => {
    if (doc.downloadUrl && doc.downloadUrl !== '#') {
      window.open(doc.downloadUrl, '_blank')
    } else {
      alert('Download will be available soon')
    }
  }

  const handleView = (doc: StatutoryDocument) => {
    if (doc.fileUrl) {
      window.open(doc.fileUrl, '_blank')
    } else {
      alert('View will be available soon')
    }
  }

  const availableYears = Array.from(new Set(documents.map(d => d.year || d.period.split('-')[0]).filter(Boolean))).sort().reverse()

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => router.back()}
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                My Statutory Documents
              </h1>
              <p className="text-gray-500 dark:text-gray-400 mt-1">
                View and download your statutory documents
              </p>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => router.push('/statutory/form-16')}>
            <CardHeader>
              <CardTitle className="text-lg flex items-center space-x-2">
                <Shield className="h-5 w-5 text-blue-600" />
                <span>Form-16</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Download your Form-16 for tax filing
              </p>
            </CardContent>
          </Card>

          <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => router.push('/statutory/deductions')}>
            <CardHeader>
              <CardTitle className="text-lg flex items-center space-x-2">
                <FileText className="h-5 w-5 text-green-600" />
                <span>Deductions</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                View your PF, ESI, TDS deductions
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center space-x-2">
                <Calendar className="h-5 w-5 text-purple-600" />
                <span>All Documents</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {documents.length} documents available
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card>
          <CardHeader>
            <CardTitle>My Documents</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-4 mb-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <input
                  type="text"
                  placeholder="Search documents..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-800 dark:border-gray-700 dark:text-white"
                />
              </div>
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-800 dark:border-gray-700 dark:text-white"
              >
                <option value="all">All Types</option>
                <option value="form16">Form-16</option>
                <option value="payslip">Payslip</option>
                <option value="pf_statement">PF Statement</option>
                <option value="esi_statement">ESI Statement</option>
                <option value="tds_certificate">TDS Certificate</option>
              </select>
              <select
                value={yearFilter}
                onChange={(e) => setYearFilter(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-800 dark:border-gray-700 dark:text-white"
              >
                <option value="all">All Years</option>
                {availableYears.map(year => (
                  <option key={year} value={year}>{year}</option>
                ))}
              </select>
            </div>

            {loading ? (
              <div className="flex justify-center items-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-blue-500" />
              </div>
            ) : filteredDocuments.length === 0 ? (
              <div className="text-center py-12 text-gray-500">
                No documents found
              </div>
            ) : (
              <div className="space-y-4">
                {filteredDocuments.map((doc) => (
                  <div
                    key={doc.id}
                    className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 dark:border-gray-700"
                  >
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                        {getTypeIcon(doc.type)}
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 dark:text-white">
                          {doc.title}
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          {getTypeLabel(doc.type)} • {doc.period} • {new Date(doc.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant={doc.status === 'available' ? 'default' : 'secondary'}>
                        {doc.status}
                      </Badge>
                      {doc.status === 'available' && (
                        <>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleView(doc)}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDownload(doc)}
                          >
                            <Download className="h-4 w-4" />
                          </Button>
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  )
}


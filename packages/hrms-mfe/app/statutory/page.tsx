'use client'

export const dynamic = 'force-dynamic'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { apiClient } from '@etelios/shared'
import { 
  FileText, 
  Download, 
  CheckCircle, 
  Clock, 
  XCircle,
  Eye,
  Plus,
  ArrowLeft,
  Search,
  Filter,
  Loader2,
  FileCheck
} from 'lucide-react'

interface StatExport {
  id: string
  exportType: 'epf' | 'esic' | 'form24q' | 'form16' | 'lwf'
  period: string
  status: 'pending' | 'generated' | 'validated' | 'filed' | 'error'
  fileName?: string
  filePath?: string
  recordCount: number
  createdAt: string
  generatedAt?: string
  validatedAt?: string
  filedAt?: string
  errorMessage?: string
}

export default function StatutoryExportsPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [exports, setExports] = useState<StatExport[]>([])
  const [filteredExports, setFilteredExports] = useState<StatExport[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [typeFilter, setTypeFilter] = useState<string>('all')
  const [statusFilter, setStatusFilter] = useState<string>('all')

  const [stats, setStats] = useState({
    totalExports: 0,
    pendingGeneration: 0,
    generatedThisMonth: 0,
    filedThisMonth: 0,
    onTimeFilingPercentage: 0
  })

  useEffect(() => {
    fetchExports()
  }, [])

  useEffect(() => {
    filterExports()
  }, [exports, searchTerm, typeFilter, statusFilter])

  const fetchExports = async () => {
    try {
      setLoading(true)
      const response = await apiClient.get('/api/hr/statutory/exports')
      const result = response.data
      
      if (result) {
        const exportsData = Array.isArray(result) ? result : (result.data || [])
        setExports(exportsData)
        
        // Calculate stats
        const pending = exportsData.filter((e: StatExport) => e.status === 'pending')
        const generated = exportsData.filter((e: StatExport) => e.status === 'generated' || e.status === 'validated' || e.status === 'filed')
        const filed = exportsData.filter((e: StatExport) => e.status === 'filed')
        
        setStats({
          totalExports: exportsData.length,
          pendingGeneration: pending.length,
          generatedThisMonth: generated.length,
          filedThisMonth: filed.length,
          onTimeFilingPercentage: exportsData.length > 0 ? (filed.length / exportsData.length) * 100 : 0
        })
      }
    } catch (error) {
      console.error('Error fetching statutory exports:', error)
    } finally {
      setLoading(false)
    }
  }

  const filterExports = () => {
    let filtered = [...exports]

    if (searchTerm) {
      filtered = filtered.filter(exp => 
        exp.period.toLowerCase().includes(searchTerm.toLowerCase()) ||
        exp.exportType.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    if (typeFilter !== 'all') {
      filtered = filtered.filter(exp => exp.exportType === typeFilter)
    }

    if (statusFilter !== 'all') {
      filtered = filtered.filter(exp => exp.status === statusFilter)
    }

    setFilteredExports(filtered)
  }

  const getTypeLabel = (type: string) => {
    const typeMap: Record<string, string> = {
      epf: 'EPF ECR',
      esic: 'ESIC Contribution',
      form24q: 'Form-24Q (TDS)',
      form16: 'Form-16/16A',
      lwf: 'Labour Welfare Fund (LWF)'
    }
    return typeMap[type] || type
  }

  const getStatusBadge = (status: string) => {
    const statusMap: Record<string, { label: string; variant: 'default' | 'secondary' | 'destructive' | 'outline' }> = {
      pending: { label: 'Pending', variant: 'secondary' },
      generated: { label: 'Generated', variant: 'outline' },
      validated: { label: 'Validated', variant: 'default' },
      filed: { label: 'Filed', variant: 'default' },
      error: { label: 'Error', variant: 'destructive' }
    }
    
    const statusInfo = statusMap[status] || { label: status, variant: 'outline' as const }
    return <Badge variant={statusInfo.variant}>{statusInfo.label}</Badge>
  }

  const handleGenerate = async (type: string, period: string) => {
    try {
      setLoading(true)
      let endpoint = ''
      
      switch(type) {
        case 'epf':
          endpoint = '/api/hr/statutory/pf'
          break
        case 'esic':
          endpoint = '/api/hr/statutory/esi'
          break
        case 'form24q':
          endpoint = '/api/hr/statutory/tds'
          break
        case 'form16':
          endpoint = '/api/hr/statutory/form16'
          break
        case 'lwf':
          endpoint = '/api/hr/statutory/lwf'
          break
      }

      const response = await apiClient.post(endpoint, { period })
      const result = response.data

      if (result) {
        fetchExports()
      }
    } catch (error) {
      console.error('Error generating export:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleValidate = async (exportId: string) => {
    try {
      const response = await apiClient.post('/api/hr/statutory/validate', { exportId })
      const result = response.data

      if (result) {
        fetchExports()
      }
    } catch (error) {
      console.error('Error validating export:', error)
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
              onClick={() => router.back()}
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                Statutory Management
              </h1>
              <p className="text-gray-500 dark:text-gray-400 mt-1">
                Generate and manage statutory compliance exports (HR/Admin)
              </p>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Total Exports</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalExports}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Pending Generation</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-600">{stats.pendingGeneration}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Generated This Month</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">{stats.generatedThisMonth}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Filed This Month</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{stats.filedThisMonth}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>On-time Filing %</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{Math.round(stats.onTimeFilingPercentage)}%</div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Generate */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">EPF ECR</CardTitle>
            </CardHeader>
            <CardContent>
              <Button 
                onClick={() => router.push('/statutory/generate/epf')}
                className="w-full"
              >
                Generate EPF
              </Button>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">ESIC Contribution</CardTitle>
            </CardHeader>
            <CardContent>
              <Button 
                onClick={() => router.push('/statutory/generate/esic')}
                className="w-full"
              >
                Generate ESIC
              </Button>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Form-24Q (TDS)</CardTitle>
            </CardHeader>
            <CardContent>
              <Button 
                onClick={() => router.push('/statutory/generate/form24q')}
                className="w-full"
              >
                Generate Form-24Q
              </Button>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Form-16/16A</CardTitle>
            </CardHeader>
            <CardContent>
              <Button 
                onClick={() => router.push('/statutory/generate/form16')}
                className="w-full"
              >
                Generate Form-16
              </Button>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">LWF</CardTitle>
            </CardHeader>
            <CardContent>
              <Button 
                onClick={() => router.push('/statutory/generate/lwf')}
                className="w-full"
              >
                Generate LWF
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Exports Table */}
        <Card>
          <CardHeader>
            <CardTitle>Export History</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-4 mb-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <input
                  type="text"
                  placeholder="Search by period or type..."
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
                <option value="epf">EPF</option>
                <option value="esic">ESIC</option>
                <option value="form24q">Form-24Q</option>
                <option value="form16">Form-16</option>
                <option value="lwf">LWF</option>
              </select>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-800 dark:border-gray-700 dark:text-white"
              >
                <option value="all">All Status</option>
                <option value="pending">Pending</option>
                <option value="generated">Generated</option>
                <option value="validated">Validated</option>
                <option value="filed">Filed</option>
                <option value="error">Error</option>
              </select>
            </div>

            {loading ? (
              <div className="flex justify-center items-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-blue-500" />
              </div>
            ) : filteredExports.length === 0 ? (
              <div className="text-center py-12 text-gray-500">
                No exports found
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left p-3 font-semibold">Type</th>
                      <th className="text-left p-3 font-semibold">Period</th>
                      <th className="text-right p-3 font-semibold">Records</th>
                      <th className="text-left p-3 font-semibold">Status</th>
                      <th className="text-left p-3 font-semibold">Generated</th>
                      <th className="text-left p-3 font-semibold">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredExports.map((exp) => (
                      <tr key={exp.id} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                        <td className="p-3">{getTypeLabel(exp.exportType)}</td>
                        <td className="p-3">{exp.period}</td>
                        <td className="p-3 text-right">{exp.recordCount}</td>
                        <td className="p-3">{getStatusBadge(exp.status)}</td>
                        <td className="p-3">
                          {exp.generatedAt ? new Date(exp.generatedAt).toLocaleDateString() : '-'}
                        </td>
                        <td className="p-3">
                          <div className="flex items-center space-x-2">
                            {exp.status === 'generated' && (
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleValidate(exp.id)}
                              >
                                <FileCheck className="h-4 w-4" />
                              </Button>
                            )}
                            {exp.filePath && (
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => window.open(exp.filePath, '_blank')}
                              >
                                <Download className="h-4 w-4" />
                              </Button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  )
}






'use client'

import { useMemo, useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { FolderOpen, Plus } from 'lucide-react'
import AdminLayout from '@/components/layout/AdminLayout'
import { legacyResourceActionPermissionAliases } from '@etelios/shared'
import { PermissionWrapper } from '@etelios/shared/components/auth/PermissionWrapper'
import { useShellDocumentsList } from '@/hooks/useShellDocumentsList'

const REPORTS_READ_PAGE_CODES = [
  ...legacyResourceActionPermissionAliases('reports', 'read'),
  'view_reports',
]

export default function DocumentsPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [categoryFilter, setCategoryFilter] = useState<string>('all')
  const [statusFilter, setStatusFilter] = useState<string>('all')

  const documentsQuery = useShellDocumentsList()

  const filteredDocuments = useMemo(() => {
    const docs = documentsQuery.data ?? []
    return docs.filter((document) => {
      const matchesSearch =
        document.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        document.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
        document.tags.some((tag) => tag.toLowerCase().includes(searchTerm.toLowerCase()))

      const matchesCategory = categoryFilter === 'all' || document.category === categoryFilter
      const matchesStatus = statusFilter === 'all' || document.status === statusFilter

      return matchesSearch && matchesCategory && matchesStatus
    })
  }, [documentsQuery.data, searchTerm, categoryFilter, statusFilter])

  if (documentsQuery.isLoading) {
    return (
      <PermissionWrapper codes={REPORTS_READ_PAGE_CODES}>
        <AdminLayout>
          <div className="flex items-center justify-center min-h-[400px]">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
              <p className="text-slate-600 dark:text-slate-400">Loading Documents...</p>
            </div>
          </div>
        </AdminLayout>
      </PermissionWrapper>
    )
  }

  return (
    <PermissionWrapper codes={REPORTS_READ_PAGE_CODES}>
      <AdminLayout>
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-slate-50 dark:from-slate-900 dark:via-blue-900 dark:to-purple-900 p-6">
          <div className="max-w-7xl mx-auto space-y-6">
            <div className="mb-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                    <FolderOpen className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Document Management</h1>
                    <p className="text-gray-600 dark:text-gray-300">
                      Manage and organize your documents ({filteredDocuments.length} shown)
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Button type="button">
                    <Plus className="h-4 w-4 mr-2" />
                    Upload Document
                  </Button>
                </div>
              </div>
            </div>

            <Card className="border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-slate-900/80 backdrop-blur">
              <CardHeader>
                <CardTitle className="text-lg">Library</CardTitle>
                <CardDescription>
                  Data loads via React Query (<code className="text-xs">shellQueryKeys.documentsList()</code>). Wire{' '}
                  <code className="text-xs">/api/documents</code> when the BFF is ready.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 text-sm text-slate-600 dark:text-slate-300">
                <p>
                  Filters below apply client-side once the API returns rows (currently empty until{' '}
                  <code className="text-xs">/api/documents</code> exists).
                </p>
                <div className="flex flex-wrap gap-2 items-center">
                  <label className="text-xs font-medium uppercase tracking-wide text-slate-500">Search</label>
                  <input
                    className="rounded border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 px-2 py-1 text-sm"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Name, category, tag…"
                  />
                  <label className="text-xs font-medium uppercase tracking-wide text-slate-500">Category</label>
                  <select
                    className="rounded border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 px-2 py-1 text-sm"
                    value={categoryFilter}
                    onChange={(e) => setCategoryFilter(e.target.value)}
                  >
                    <option value="all">All</option>
                  </select>
                  <label className="text-xs font-medium uppercase tracking-wide text-slate-500">Status</label>
                  <select
                    className="rounded border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 px-2 py-1 text-sm"
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                  >
                    <option value="all">All</option>
                    <option value="active">active</option>
                    <option value="archived">archived</option>
                    <option value="deleted">deleted</option>
                  </select>
                </div>
                {filteredDocuments.length === 0 ? (
                  <p className="rounded-lg border border-dashed border-slate-300 dark:border-slate-600 p-6 text-center">
                    No documents match the current filters (or the list is empty).
                  </p>
                ) : (
                  <ul className="divide-y divide-slate-200 dark:divide-slate-700 rounded-lg border border-slate-200 dark:border-slate-700">
                    {filteredDocuments.map((d) => (
                      <li key={d.id} className="flex justify-between gap-4 px-3 py-2">
                        <span className="font-medium text-slate-900 dark:text-slate-100">{d.name}</span>
                        <span className="text-xs text-slate-500">{d.category}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </AdminLayout>
    </PermissionWrapper>
  )
}

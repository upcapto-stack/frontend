/** Shell `/documents` — list item shape (BFF `/api/documents` when implemented). */

export interface ShellDocument {
  id: string
  name: string
  type: string
  size: number
  category: string
  uploadedBy: string
  uploadDate: string
  lastModified: string
  status: 'active' | 'archived' | 'deleted'
  permissions: 'public' | 'private' | 'restricted'
  version: string
  tags: string[]
  fileUrl?: string
}

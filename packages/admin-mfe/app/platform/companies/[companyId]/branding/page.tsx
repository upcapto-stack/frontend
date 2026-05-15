'use client'

import { useState, useEffect, useCallback } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Palette, Upload, RefreshCw, Loader2, AlertTriangle,
  CheckCircle, ArrowLeft, Eye, Building2
} from 'lucide-react'
import { getTenantBranding, updateTenantBranding, getCloudinarySignature } from '@/lib/api/super-admin-api'
import type { TenantBranding } from '@/lib/api/super-admin.types'

const PRESET_COLORS = [
  '#3b82f6', '#8b5cf6', '#ec4899', '#ef4444',
  '#f97316', '#eab308', '#22c55e', '#14b8a6',
  '#0ea5e9', '#6366f1', '#a855f7', '#1a1a2e',
]

async function uploadToCloudinary(
  file: File,
  sig: { signature: string; timestamp: number; cloud_name: string; api_key: string; folder: string }
): Promise<string> {
  const form = new FormData()
  form.append('file', file)
  form.append('signature', sig.signature)
  form.append('timestamp', String(sig.timestamp))
  form.append('api_key', sig.api_key)
  form.append('folder', sig.folder)
  const res = await fetch(
    `https://api.cloudinary.com/v1_1/${sig.cloud_name}/image/upload`,
    { method: 'POST', body: form }
  )
  if (!res.ok) throw new Error('Upload failed')
  const data = await res.json()
  return data.secure_url as string
}

export default function TenantBrandingPage() {
  const params = useParams()
  const router = useRouter()
  const companyId = (params?.companyId as string) ?? ''

  const [branding, setBranding] = useState<TenantBranding | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const [primaryColor, setPrimaryColor] = useState('#3b82f6')
  const [logoUrl, setLogoUrl] = useState<string | null>(null)
  const [displayName, setDisplayName] = useState('')

  const [uploading, setUploading] = useState(false)
  const [saving, setSaving] = useState(false)
  const [saveSuccess, setSaveSuccess] = useState(false)
  const [saveError, setSaveError] = useState<string | null>(null)

  const fetchBranding = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      const data = await getTenantBranding(companyId)
      setBranding(data)
      setPrimaryColor(data?.primary_color ?? '#6366f1')
      setLogoUrl(data?.logo_url ?? null)
      setDisplayName(data?.company_display_name ?? '')
    } catch (err: unknown) {
      const e = err as { error?: { message?: string } }
      setError(e?.error?.message ?? 'Failed to load branding')
    } finally {
      setLoading(false)
    }
  }, [companyId])

  useEffect(() => { fetchBranding() }, [fetchBranding])

  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    if (file.size > 2 * 1024 * 1024) {
      setSaveError('Logo must be under 2MB')
      return
    }
    if (!file.type.startsWith('image/')) {
      setSaveError('File must be an image (PNG, JPG, SVG, WebP)')
      return
    }
    try {
      setUploading(true)
      setSaveError(null)
      const sig = await getCloudinarySignature(companyId)
      const url = await uploadToCloudinary(file, sig)
      setLogoUrl(url)
    } catch {
      setSaveError('Logo upload failed. Please try again.')
    } finally {
      setUploading(false)
    }
  }

  const handleSave = async () => {
    try {
      setSaving(true)
      setSaveError(null)
      setSaveSuccess(false)
      const updated = await updateTenantBranding(companyId, {
        primary_color: primaryColor,
        logo_url: logoUrl,
        company_display_name: displayName || null,
      })
      setBranding(updated)
      setSaveSuccess(true)
      setTimeout(() => setSaveSuccess(false), 3000)
    } catch (err: unknown) {
      const e = err as { error?: { message?: string } }
      setSaveError(e?.error?.message ?? 'Failed to save branding')
      setTimeout(() => setSaveError(null), 4000)
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin text-blue-500 mx-auto mb-3" />
          <p className="text-gray-600 dark:text-gray-400">Loading branding...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <AlertTriangle className="h-12 w-12 text-orange-500 mx-auto mb-4" />
          <p className="text-gray-900 dark:text-white font-semibold mb-2">Failed to load branding</p>
          <p className="text-gray-600 dark:text-gray-400 mb-4">{error}</p>
          <Button onClick={fetchBranding} variant="outline">
            <RefreshCw className="h-4 w-4 mr-2" />
            Try again
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6 p-6">

      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="sm"
            onClick={() => router.push(`/platform/companies/${companyId}/overview`)}
          >
            <ArrowLeft className="h-4 w-4 mr-1" />
            Back
          </Button>
          <div>
            <h1 className="text-xl font-semibold text-gray-900 dark:text-white">
              Tenant Branding
            </h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Customize how this tenant appears across all MFEs
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {saveSuccess && (
            <span className="flex items-center gap-1 text-sm text-green-600">
              <CheckCircle className="h-4 w-4" />
              Saved — changes will apply on next tenant login
            </span>
          )}
          {saveError && (
            <span className="flex items-center gap-1 text-sm text-red-600">
              <AlertTriangle className="h-4 w-4" />
              {saveError}
            </span>
          )}
          <Button onClick={handleSave} disabled={saving || uploading}>
            {saving
              ? <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              : <CheckCircle className="h-4 w-4 mr-2" />
            }
            {saving ? 'Saving...' : 'Save Branding'}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Left — controls */}
        <div className="space-y-6">

          {/* Display name */}
          <Card className="bg-white/80 dark:bg-gray-800/80 border border-gray-200 dark:border-gray-700">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Building2 className="h-5 w-5 mr-2 text-blue-500" />
                Display Name
              </CardTitle>
              <CardDescription>
                Override how this tenant&apos;s company name appears in their dashboard
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-1.5">
                <Label htmlFor="displayName">Company Display Name</Label>
                <Input
                  id="displayName"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  placeholder="Leave empty to use registered company name"
                />
              </div>
            </CardContent>
          </Card>

          {/* Primary color */}
          <Card className="bg-white/80 dark:bg-gray-800/80 border border-gray-200 dark:border-gray-700">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Palette className="h-5 w-5 mr-2 text-purple-500" />
                Primary Color
              </CardTitle>
              <CardDescription>
                Applied as --tenant-primary CSS variable across all MFEs
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <input
                  type="color"
                  value={primaryColor}
                  onChange={(e) => setPrimaryColor(e.target.value)}
                  className="h-10 w-16 rounded border border-gray-300 dark:border-gray-600 cursor-pointer"
                />
                <Input
                  value={primaryColor}
                  onChange={(e) => setPrimaryColor(e.target.value)}
                  placeholder="#3b82f6"
                  className="flex-1 font-mono"
                  maxLength={7}
                />
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-2">Preset colors</p>
                <div className="grid grid-cols-6 gap-2">
                  {PRESET_COLORS.map((color) => (
                    <button
                      key={color}
                      onClick={() => setPrimaryColor(color)}
                      className="h-8 w-8 rounded-lg border-2 transition-transform hover:scale-110"
                      style={{
                        backgroundColor: color,
                        borderColor: primaryColor === color ? '#000' : 'transparent',
                      }}
                      title={color}
                    />
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Logo upload */}
          <Card className="bg-white/80 dark:bg-gray-800/80 border border-gray-200 dark:border-gray-700">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Upload className="h-5 w-5 mr-2 text-green-500" />
                Logo
              </CardTitle>
              <CardDescription>
                PNG, JPG, SVG or WebP — max 2MB. Displayed in tenant dashboard header.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-xl cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleLogoUpload}
                  disabled={uploading}
                />
                {uploading ? (
                  <div className="flex flex-col items-center gap-2">
                    <Loader2 className="h-8 w-8 animate-spin text-blue-500" />
                    <p className="text-sm text-gray-500">Uploading to Cloudinary...</p>
                  </div>
                ) : (
                  <div className="flex flex-col items-center gap-2">
                    <Upload className="h-8 w-8 text-gray-400" />
                    <p className="text-sm text-gray-500">Click to upload logo</p>
                    <p className="text-xs text-gray-400">PNG, JPG, SVG, WebP · max 2MB</p>
                  </div>
                )}
              </label>
              {logoUrl && (
                <div className="space-y-2">
                  <p className="text-xs text-gray-500">Current logo URL</p>
                  <Input value={logoUrl} readOnly className="font-mono text-xs" />
                  <Button
                    variant="outline"
                    size="sm"
                    className="text-red-600"
                    onClick={() => setLogoUrl(null)}
                  >
                    Remove logo
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>

        </div>

        {/* Right — live preview */}
        <div className="space-y-6">
          <Card className="bg-white/80 dark:bg-gray-800/80 border border-gray-200 dark:border-gray-700 sticky top-6">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Eye className="h-5 w-5 mr-2 text-blue-500" />
                Live Preview
              </CardTitle>
              <CardDescription>
                How the sidebar and header will look for this tenant
              </CardDescription>
            </CardHeader>
            <CardContent>

              {/* Sidebar preview */}
              <div
                className="rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700"
                style={{ background: primaryColor }}
              >
                {/* Header bar */}
                <div className="flex items-center gap-3 px-4 py-3" style={{ background: `${primaryColor}dd` }}>
                  {logoUrl ? (
                    <img
                      src={logoUrl}
                      alt="Logo"
                      className="h-7 w-7 rounded object-contain bg-white p-0.5"
                      onError={(e) => (e.currentTarget.style.display = 'none')}
                    />
                  ) : (
                    <div className="h-7 w-7 rounded bg-white/20 flex items-center justify-center">
                      <Building2 className="h-4 w-4 text-white" />
                    </div>
                  )}
                  <span className="text-white font-semibold text-sm truncate">
                    {displayName || 'Company Name'}
                  </span>
                </div>

                {/* Nav items */}
                <div className="p-3 space-y-1">
                  {['Dashboard', 'Employees', 'Attendance', 'Payroll', 'Reports'].map((item, i) => (
                    <div
                      key={item}
                      className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm"
                      style={{
                        background: i === 0 ? 'rgba(255,255,255,0.2)' : 'transparent',
                        color: 'rgba(255,255,255,0.9)',
                      }}
                    >
                      <div className="h-4 w-4 rounded bg-white/30" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              {/* Color swatch */}
              <div className="mt-4 p-3 rounded-lg border border-gray-200 dark:border-gray-700">
                <p className="text-xs text-gray-500 mb-2">CSS variable applied</p>
                <div className="flex items-center gap-3">
                  <div
                    className="h-8 w-8 rounded-lg flex-shrink-0"
                    style={{ background: primaryColor }}
                  />
                  <code className="text-xs font-mono text-gray-700 dark:text-gray-300">
                    --tenant-primary: {primaryColor}
                  </code>
                </div>
              </div>

              {/* Last saved */}
              {branding?.updatedAt && (
                <p className="text-xs text-gray-400 mt-3">
                  Last saved: {new Date(branding.updatedAt).toLocaleString('en-IN')}
                </p>
              )}

            </CardContent>
          </Card>
        </div>

      </div>
    </div>
  )
}

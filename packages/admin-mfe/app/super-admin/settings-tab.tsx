'use client'

import { useState, useEffect, useCallback } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Settings, RefreshCw, Loader2, AlertTriangle,
  CheckCircle, Globe, Bell, Palette, Server
} from 'lucide-react'
import { getPlatformSettings, updatePlatformSettings } from '@/lib/api/super-admin-api'
import type { PlatformSettings } from '@/lib/api/super-admin.types'

function deepMerge<T extends object>(base: T, partial: Partial<T>): T {
  const result = { ...base }
  for (const key of Object.keys(partial) as (keyof T)[]) {
    const val = partial[key]
    if (val && typeof val === 'object' && !Array.isArray(val)) {
      result[key] = deepMerge(base[key] as object, val as object) as T[keyof T]
    } else if (val !== undefined) {
      result[key] = val as T[keyof T]
    }
  }
  return result
}

const DEFAULT_SETTINGS: PlatformSettings = {
  general: { platformName: '', supportEmail: '', timezone: 'Asia/Kolkata' },
  features: { maintenanceMode: false, allowRegistration: false, emailNotifications: true },
  integrations: { smtpHost: '', smtpPort: 587 },
  branding: { primaryColor: '#3b82f6', logoUrl: '' },
}

export default function SettingsTab() {
  const [settings, setSettings] = useState<PlatformSettings>(DEFAULT_SETTINGS)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [saveSuccess, setSaveSuccess] = useState(false)
  const [saveError, setSaveError] = useState<string | null>(null)

  const fetchSettings = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      const data = await getPlatformSettings()
      setSettings(data)
    } catch (err: unknown) {
      const e = err as { error?: { message?: string } }
      setError(e?.error?.message ?? 'Failed to load settings')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { fetchSettings() }, [fetchSettings])

  const handleChange = (section: keyof PlatformSettings, key: string, value: string | boolean | number) => {
    setSettings(prev => ({
      ...prev,
      [section]: { ...prev[section], [key]: value },
    }))
  }

  const handleSave = async () => {
    try {
      setSaving(true)
      setSaveError(null)
      setSaveSuccess(false)
      await updatePlatformSettings(settings)
      setSaveSuccess(true)
      setTimeout(() => setSaveSuccess(false), 3000)
    } catch (err: unknown) {
      const e = err as { error?: { message?: string } }
      setSaveError(e?.error?.message ?? 'Failed to save settings')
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
          <p className="text-gray-600 dark:text-gray-400">Loading settings...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <AlertTriangle className="h-12 w-12 text-orange-500 mx-auto mb-4" />
          <p className="text-gray-900 dark:text-white font-semibold mb-2">Failed to load settings</p>
          <p className="text-gray-600 dark:text-gray-400 mb-4">{error}</p>
          <Button onClick={fetchSettings} variant="outline">
            <RefreshCw className="h-4 w-4 mr-2" />
            Try again
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Platform Settings</h2>
        <div className="flex items-center gap-2">
          {saveSuccess && (
            <span className="flex items-center gap-1 text-sm text-green-600">
              <CheckCircle className="h-4 w-4" />
              Saved
            </span>
          )}
          {saveError && (
            <span className="flex items-center gap-1 text-sm text-red-600">
              <AlertTriangle className="h-4 w-4" />
              {saveError}
            </span>
          )}
          <Button onClick={fetchSettings} variant="outline" size="sm" disabled={loading || saving}>
            <RefreshCw className={`h-4 w-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
          <Button onClick={handleSave} disabled={saving}>
            {saving ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Settings className="h-4 w-4 mr-2" />}
            {saving ? 'Saving...' : 'Save Settings'}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* General */}
        <Card className="bg-white/80 dark:bg-gray-800/80 border border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Globe className="h-5 w-5 mr-2 text-blue-500" />
              General
            </CardTitle>
            <CardDescription>Platform identity and contact</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="platformName">Platform Name</Label>
              <Input
                id="platformName"
                value={settings.general.platformName}
                onChange={(e) => handleChange('general', 'platformName', e.target.value)}
                placeholder="Etelios"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="supportEmail">Support Email</Label>
              <Input
                id="supportEmail"
                type="email"
                value={settings.general.supportEmail}
                onChange={(e) => handleChange('general', 'supportEmail', e.target.value)}
                placeholder="support@etelios.com"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="timezone">Timezone</Label>
              <Input
                id="timezone"
                value={settings.general.timezone}
                onChange={(e) => handleChange('general', 'timezone', e.target.value)}
                placeholder="Asia/Kolkata"
              />
            </div>
          </CardContent>
        </Card>

        {/* Feature Flags */}
        <Card className="bg-white/80 dark:bg-gray-800/80 border border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Bell className="h-5 w-5 mr-2 text-purple-500" />
              Feature Flags
            </CardTitle>
            <CardDescription>Toggle platform-wide features</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {([
              { key: 'maintenanceMode', label: 'Maintenance Mode', description: 'Block all tenant logins' },
              { key: 'allowRegistration', label: 'Allow Registration', description: 'New tenants can self-register' },
              { key: 'emailNotifications', label: 'Email Notifications', description: 'Send system emails to tenants' },
            ] as { key: keyof PlatformSettings['features']; label: string; description: string }[]).map(({ key, label, description }) => (
              <div key={key} className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-sm font-medium text-gray-900 dark:text-white">{label}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{description}</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer flex-shrink-0">
                  <input
                    type="checkbox"
                    className="sr-only peer"
                    checked={settings.features[key]}
                    onChange={(e) => handleChange('features', key, e.target.checked)}
                  />
                  <div className="w-10 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                </label>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* SMTP */}
        <Card className="bg-white/80 dark:bg-gray-800/80 border border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Server className="h-5 w-5 mr-2 text-green-500" />
              SMTP Configuration
            </CardTitle>
            <CardDescription>Outgoing email server settings</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="smtpHost">SMTP Host</Label>
              <Input
                id="smtpHost"
                value={settings.integrations.smtpHost}
                onChange={(e) => handleChange('integrations', 'smtpHost', e.target.value)}
                placeholder="smtp.sendgrid.net"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="smtpPort">SMTP Port</Label>
              <Input
                id="smtpPort"
                type="number"
                value={settings.integrations.smtpPort}
                onChange={(e) => handleChange('integrations', 'smtpPort', Number(e.target.value))}
                placeholder="587"
              />
            </div>
          </CardContent>
        </Card>

        {/* Branding */}
        <Card className="bg-white/80 dark:bg-gray-800/80 border border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Palette className="h-5 w-5 mr-2 text-pink-500" />
              Branding
            </CardTitle>
            <CardDescription>Platform visual identity</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="primaryColor">Primary Color</Label>
              <div className="flex items-center gap-3">
                <input
                  type="color"
                  id="primaryColor"
                  value={settings.branding.primaryColor}
                  onChange={(e) => handleChange('branding', 'primaryColor', e.target.value)}
                  className="h-9 w-14 rounded border border-gray-300 dark:border-gray-600 cursor-pointer"
                />
                <Input
                  value={settings.branding.primaryColor}
                  onChange={(e) => handleChange('branding', 'primaryColor', e.target.value)}
                  placeholder="#3b82f6"
                  className="flex-1 font-mono"
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="logoUrl">Logo URL</Label>
              <Input
                id="logoUrl"
                value={settings.branding.logoUrl}
                onChange={(e) => handleChange('branding', 'logoUrl', e.target.value)}
                placeholder="https://cdn.etelios.com/logo.png"
              />
              {settings.branding.logoUrl && (
                <img
                  src={settings.branding.logoUrl}
                  alt="Logo preview"
                  className="mt-2 h-10 object-contain rounded border border-gray-200 dark:border-gray-700 p-1"
                  onError={(e) => (e.currentTarget.style.display = 'none')}
                />
              )}
            </div>
          </CardContent>
        </Card>

      </div>

    </div>
  )
}

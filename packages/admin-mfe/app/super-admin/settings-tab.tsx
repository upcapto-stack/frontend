'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { 
  Settings, Globe, Palette, Zap, RefreshCw, Loader2, 
  AlertCircle, CheckCircle, Save, AlertTriangle
} from 'lucide-react'
import { useSettings } from '@/hooks/useApi'
import { apiClient } from '@/lib/api'

export default function SettingsTab() {
  const { data: settingsData, loading: settingsLoading, error: settingsError, refetch: refetchSettings } = useSettings()
  const [isSaving, setIsSaving] = useState(false)
  const [saveError, setSaveError] = useState<string | null>(null)
  const [saveSuccess, setSaveSuccess] = useState(false)
  
  // Local state for settings form
  const [settings, setSettings] = useState<any>(settingsData || {})

  // Update local state when API data loads
  useEffect(() => {
    if (settingsData) {
      setSettings(settingsData)
    }
  }, [settingsData])

  const handleSave = async () => {
    setIsSaving(true)
    setSaveError(null)
    setSaveSuccess(false)

    try {
      await apiClient.updateSettings(settings)
      setSaveSuccess(true)
      await refetchSettings()
      setTimeout(() => setSaveSuccess(false), 3000)
    } catch (error: Record<string, unknown>) {
      setSaveError(error.message || 'Failed to save settings')
    } finally {
      setIsSaving(false)
    }
  }

  const handleSettingChange = (key: string, value: Record<string, unknown>) => {
    setSettings((prev: Record<string, unknown>) => ({
      ...prev,
      [key]: value
    }))
  }

  if (settingsLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin text-blue-600 mx-auto mb-4" />
          <p className="text-gray-600 dark:text-gray-400">Loading settings...</p>
        </div>
      </div>
    )
  }

  if (settingsError) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <AlertCircle className="h-12 w-12 text-orange-500 mx-auto mb-4" />
          <p className="text-gray-900 dark:text-white font-semibold mb-2">Failed to load settings</p>
          <p className="text-gray-600 dark:text-gray-400 mb-4">{settingsError}</p>
          <Button onClick={() => refetchSettings()}>
            <RefreshCw className="h-4 w-4 mr-2" />
            Retry
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Platform Settings & Configuration</h2>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            Global platform settings, feature flags, and customization options
          </p>
        </div>
        <Button onClick={handleSave} disabled={isSaving} className="bg-gradient-to-r from-blue-600 to-purple-600">
          {isSaving ? (
            <>
              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              Saving...
            </>
          ) : (
            <>
              <Save className="h-4 w-4 mr-2" />
              Save Settings
            </>
          )}
        </Button>
      </div>

      {/* Save Status */}
      {saveSuccess && (
        <Card className="bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800">
          <CardContent className="p-4">
            <div className="flex items-center">
              <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
              <p className="text-sm text-green-800 dark:text-green-200">Settings saved successfully!</p>
            </div>
          </CardContent>
        </Card>
      )}

      {saveError && (
        <Card className="bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800">
          <CardContent className="p-4">
            <div className="flex items-center">
              <AlertTriangle className="h-5 w-5 text-red-600 mr-2" />
              <p className="text-sm text-red-800 dark:text-red-200">{saveError}</p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Settings Form */}
      {!settingsData ? (
        <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200 dark:border-gray-700">
          <CardContent className="p-12">
            <div className="text-center">
              <Settings className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                No Settings Data Available
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Settings will appear here once available from the backend.
              </p>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* General Settings */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200 dark:border-gray-700">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Settings className="h-5 w-5 mr-2" />
                General Settings
              </CardTitle>
              <CardDescription>Basic platform configuration</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="platformName">Platform Name</Label>
                <Input
                  id="platformName"
                  value={settings.platformName || ''}
                  onChange={(e) => handleSettingChange('platformName', e.target.value)}
                  placeholder="Enter platform name"
                />
              </div>
              <div>
                <Label htmlFor="supportEmail">Support Email</Label>
                <Input
                  id="supportEmail"
                  type="email"
                  value={settings.supportEmail || ''}
                  onChange={(e) => handleSettingChange('supportEmail', e.target.value)}
                  placeholder="support@example.com"
                />
              </div>
              <div>
                <Label htmlFor="timezone">Default Timezone</Label>
                <Input
                  id="timezone"
                  value={settings.timezone || 'UTC'}
                  onChange={(e) => handleSettingChange('timezone', e.target.value)}
                  placeholder="UTC"
                />
              </div>
            </CardContent>
          </Card>

          {/* Feature Flags */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200 dark:border-gray-700">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Zap className="h-5 w-5 mr-2" />
                Feature Flags
              </CardTitle>
              <CardDescription>Enable or disable platform features</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label>Maintenance Mode</Label>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Temporarily disable platform access</p>
                </div>
                <input
                  type="checkbox"
                  checked={settings.maintenanceMode || false}
                  onChange={(e) => handleSettingChange('maintenanceMode', e.target.checked)}
                  className="rounded border-gray-300"
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label>New User Registration</Label>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Allow new user signups</p>
                </div>
                <input
                  type="checkbox"
                  checked={settings.allowRegistration !== false}
                  onChange={(e) => handleSettingChange('allowRegistration', e.target.checked)}
                  className="rounded border-gray-300"
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label>Email Notifications</Label>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Send email notifications</p>
                </div>
                <input
                  type="checkbox"
                  checked={settings.emailNotifications !== false}
                  onChange={(e) => handleSettingChange('emailNotifications', e.target.checked)}
                  className="rounded border-gray-300"
                />
              </div>
            </CardContent>
          </Card>

          {/* Integrations */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200 dark:border-gray-700">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Globe className="h-5 w-5 mr-2" />
                Integrations
              </CardTitle>
              <CardDescription>Third-party service integrations</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="smtpHost">SMTP Host</Label>
                <Input
                  id="smtpHost"
                  value={settings.smtpHost || ''}
                  onChange={(e) => handleSettingChange('smtpHost', e.target.value)}
                  placeholder="smtp.example.com"
                />
              </div>
              <div>
                <Label htmlFor="smtpPort">SMTP Port</Label>
                <Input
                  id="smtpPort"
                  type="number"
                  value={settings.smtpPort || 587}
                  onChange={(e) => handleSettingChange('smtpPort', parseInt(e.target.value))}
                  placeholder="587"
                />
              </div>
            </CardContent>
          </Card>

          {/* Branding */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200 dark:border-gray-700">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Palette className="h-5 w-5 mr-2" />
                Branding & Themes
              </CardTitle>
              <CardDescription>Platform appearance and branding</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="primaryColor">Primary Color</Label>
                <Input
                  id="primaryColor"
                  type="color"
                  value={settings.primaryColor || '#3B82F6'}
                  onChange={(e) => handleSettingChange('primaryColor', e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="logoUrl">Logo URL</Label>
                <Input
                  id="logoUrl"
                  value={settings.logoUrl || ''}
                  onChange={(e) => handleSettingChange('logoUrl', e.target.value)}
                  placeholder="https://example.com/logo.png"
                />
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}

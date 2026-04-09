'use client'

import { fetchWithBrowserAuth } from '@etelios/shared/lib/fetch-with-browser-auth'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '@/components/layout/AdminLayout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Switch } from '@/components/ui/switch'
import { Badge } from '@/components/ui/badge'
import { Shield, Lock, Eye, EyeOff, Key, AlertTriangle, CheckCircle, Settings, Bell, Smartphone, Mail, Globe, Database, Clock } from 'lucide-react'

export default function SecuritySettingsPage() {
  const router = useRouter()
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showCurrentPassword, setShowCurrentPassword] = useState(false)
  const [showNewPassword, setShowNewPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const [securitySettings, setSecuritySettings] = useState({
    twoFactorAuth: true,
    emailNotifications: true,
    smsNotifications: false,
    loginAlerts: true,
    sessionTimeout: 30,
    passwordExpiry: 90,
    accountLockout: true,
    ipWhitelist: false,
    auditLogging: true,
    dataEncryption: true
  })

  const [ipAddresses, setIpAddresses] = useState([
    '192.168.1.100',
    '192.168.1.101',
    '10.0.0.50'
  ])
  const [newIpAddress, setNewIpAddress] = useState('')

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')

    if (newPassword !== confirmPassword) {
      setError('Passwords do not match')
      setIsLoading(false)
      return
    }

    try {
      // API call to change password
      const response = await fetchWithBrowserAuth('/api/auth/change-password', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          currentPassword,
          newPassword,
        }),
      })

      if (response.ok) {
        setCurrentPassword('')
        setNewPassword('')
        setConfirmPassword('')
        // Show success message
      } else {
        const errorData = await response.json()
        setError(errorData.message || 'Failed to change password')
      }
    } catch (err) {
      setError('An error occurred while changing password')
    } finally {
      setIsLoading(false)
    }
  }

  const handleSettingChange = (setting: string, value: boolean | number) => {
    setSecuritySettings(prev => ({ ...prev, [setting]: value }))
  }

  const addIpAddress = () => {
    if (newIpAddress && !ipAddresses.includes(newIpAddress)) {
      setIpAddresses([...ipAddresses, newIpAddress])
      setNewIpAddress('')
    }
  }

  const removeIpAddress = (ip: string) => {
    setIpAddresses(ipAddresses.filter(addr => addr !== ip))
  }

  return (
    <AdminLayout>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-blue-900 dark:to-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-6xl">
        {/* Main Container */}
        <div className="bg-gradient-to-br from-white/90 to-white/70 dark:from-slate-800/90 dark:to-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-2xl shadow-2xl overflow-hidden">
          {/* Header Section */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-8 text-center">
            <div className="flex items-center justify-center mb-4">
              <Shield className="h-16 w-16 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-white mb-2">🔒 SECURITY SETTINGS</h1>
            <p className="text-blue-100 text-lg">ETELIOS HRMS SYSTEM</p>
          </div>

          {/* Content Section */}
          <div className="p-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Password Security */}
              <Card className="bg-white/50 dark:bg-slate-800/50 border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-xl font-bold text-slate-800 dark:text-white flex items-center">
                    <Key className="h-5 w-5 mr-2" />
                    PASSWORD SECURITY
                  </CardTitle>
                  <CardDescription className="text-slate-600 dark:text-slate-300">
                    Change your password and manage password policies
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handlePasswordChange} className="space-y-4">
                    <div>
                      <Label htmlFor="currentPassword" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                        Current Password *
                      </Label>
                      <div className="relative mt-1">
                        <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                        <Input
                          id="currentPassword"
                          type={showCurrentPassword ? "text" : "password"}
                          value={currentPassword}
                          onChange={(e) => setCurrentPassword(e.target.value)}
                          placeholder="Enter current password"
                          className="pl-10 pr-10"
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                          className="absolute right-3 top-1/2 transform -translate-y-1/2"
                        >
                          {showCurrentPassword ? <EyeOff className="h-4 w-4 text-slate-400" /> : <Eye className="h-4 w-4 text-slate-400" />}
                        </button>
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="newPassword" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                        New Password *
                      </Label>
                      <div className="relative mt-1">
                        <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                        <Input
                          id="newPassword"
                          type={showNewPassword ? "text" : "password"}
                          value={newPassword}
                          onChange={(e) => setNewPassword(e.target.value)}
                          placeholder="Enter new password"
                          className="pl-10 pr-10"
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setShowNewPassword(!showNewPassword)}
                          className="absolute right-3 top-1/2 transform -translate-y-1/2"
                        >
                          {showNewPassword ? <EyeOff className="h-4 w-4 text-slate-400" /> : <Eye className="h-4 w-4 text-slate-400" />}
                        </button>
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="confirmPassword" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                        Confirm New Password *
                      </Label>
                      <div className="relative mt-1">
                        <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                        <Input
                          id="confirmPassword"
                          type={showConfirmPassword ? "text" : "password"}
                          value={confirmPassword}
                          onChange={(e) => setConfirmPassword(e.target.value)}
                          placeholder="Confirm new password"
                          className="pl-10 pr-10"
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          className="absolute right-3 top-1/2 transform -translate-y-1/2"
                        >
                          {showConfirmPassword ? <EyeOff className="h-4 w-4 text-slate-400" /> : <Eye className="h-4 w-4 text-slate-400" />}
                        </button>
                      </div>
                    </div>

                    {error && (
                      <div className="p-3 bg-red-50 border border-red-200 rounded-md">
                        <p className="text-sm text-red-600">{error}</p>
                      </div>
                    )}

                    <Button
                      type="submit"
                      disabled={isLoading}
                      className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white"
                    >
                      {isLoading ? 'Changing Password...' : 'CHANGE PASSWORD'}
                    </Button>
                  </form>
                </CardContent>
              </Card>

              {/* Security Settings */}
              <Card className="bg-white/50 dark:bg-slate-800/50 border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-xl font-bold text-slate-800 dark:text-white flex items-center">
                    <Settings className="h-5 w-5 mr-2" />
                    SECURITY SETTINGS
                  </CardTitle>
                  <CardDescription className="text-slate-600 dark:text-slate-300">
                    Configure your security preferences
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Two-Factor Authentication */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <Smartphone className="h-5 w-5 text-blue-500" />
                      <div>
                        <Label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                          Two-Factor Authentication
                        </Label>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          Add an extra layer of security
                        </p>
                      </div>
                    </div>
                    <Switch
                      checked={securitySettings.twoFactorAuth}
                      onCheckedChange={(checked) => handleSettingChange('twoFactorAuth', checked)}
                    />
                  </div>

                  {/* Email Notifications */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <Mail className="h-5 w-5 text-green-500" />
                      <div>
                        <Label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                          Email Notifications
                        </Label>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          Get notified about security events
                        </p>
                      </div>
                    </div>
                    <Switch
                      checked={securitySettings.emailNotifications}
                      onCheckedChange={(checked) => handleSettingChange('emailNotifications', checked)}
                    />
                  </div>

                  {/* SMS Notifications */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <Bell className="h-5 w-5 text-orange-500" />
                      <div>
                        <Label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                          SMS Notifications
                        </Label>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          Receive SMS alerts for security events
                        </p>
                      </div>
                    </div>
                    <Switch
                      checked={securitySettings.smsNotifications}
                      onCheckedChange={(checked) => handleSettingChange('smsNotifications', checked)}
                    />
                  </div>

                  {/* Login Alerts */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <AlertTriangle className="h-5 w-5 text-yellow-500" />
                      <div>
                        <Label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                          Login Alerts
                        </Label>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          Get notified of new login attempts
                        </p>
                      </div>
                    </div>
                    <Switch
                      checked={securitySettings.loginAlerts}
                      onCheckedChange={(checked) => handleSettingChange('loginAlerts', checked)}
                    />
                  </div>

                  {/* Account Lockout */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <Lock className="h-5 w-5 text-red-500" />
                      <div>
                        <Label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                          Account Lockout
                        </Label>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          Lock account after failed attempts
                        </p>
                      </div>
                    </div>
                    <Switch
                      checked={securitySettings.accountLockout}
                      onCheckedChange={(checked) => handleSettingChange('accountLockout', checked)}
                    />
                  </div>

                  {/* IP Whitelist */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <Globe className="h-5 w-5 text-purple-500" />
                      <div>
                        <Label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                          IP Whitelist
                        </Label>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          Restrict access to specific IP addresses
                        </p>
                      </div>
                    </div>
                    <Switch
                      checked={securitySettings.ipWhitelist}
                      onCheckedChange={(checked) => handleSettingChange('ipWhitelist', checked)}
                    />
                  </div>

                  {/* Audit Logging */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <Database className="h-5 w-5 text-indigo-500" />
                      <div>
                        <Label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                          Audit Logging
                        </Label>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          Log all security-related activities
                        </p>
                      </div>
                    </div>
                    <Switch
                      checked={securitySettings.auditLogging}
                      onCheckedChange={(checked) => handleSettingChange('auditLogging', checked)}
                    />
                  </div>

                  {/* Data Encryption */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <Shield className="h-5 w-5 text-emerald-500" />
                      <div>
                        <Label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                          Data Encryption
                        </Label>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          Encrypt sensitive data at rest
                        </p>
                      </div>
                    </div>
                    <Switch
                      checked={securitySettings.dataEncryption}
                      onCheckedChange={(checked) => handleSettingChange('dataEncryption', checked)}
                    />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Session Settings */}
            <Card className="bg-white/50 dark:bg-slate-800/50 border-0 shadow-lg mt-8">
              <CardHeader>
                <CardTitle className="text-xl font-bold text-slate-800 dark:text-white flex items-center">
                  <Clock className="h-5 w-5 mr-2" />
                  SESSION SETTINGS
                </CardTitle>
                <CardDescription className="text-slate-600 dark:text-slate-300">
                  Configure session timeout and password expiry
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="sessionTimeout" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                      Session Timeout (minutes)
                    </Label>
                    <Input
                      id="sessionTimeout"
                      type="number"
                      value={securitySettings.sessionTimeout}
                      onChange={(e) => handleSettingChange('sessionTimeout', parseInt(e.target.value))}
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="passwordExpiry" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                      Password Expiry (days)
                    </Label>
                    <Input
                      id="passwordExpiry"
                      type="number"
                      value={securitySettings.passwordExpiry}
                      onChange={(e) => handleSettingChange('passwordExpiry', parseInt(e.target.value))}
                      className="mt-1"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* IP Whitelist Management */}
            {securitySettings.ipWhitelist && (
              <Card className="bg-white/50 dark:bg-slate-800/50 border-0 shadow-lg mt-8">
                <CardHeader>
                  <CardTitle className="text-xl font-bold text-slate-800 dark:text-white flex items-center">
                    <Globe className="h-5 w-5 mr-2" />
                    IP WHITELIST MANAGEMENT
                  </CardTitle>
                  <CardDescription className="text-slate-600 dark:text-slate-300">
                    Manage allowed IP addresses
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex space-x-2">
                      <Input
                        value={newIpAddress}
                        onChange={(e) => setNewIpAddress(e.target.value)}
                        placeholder="Enter IP address (e.g., 192.168.1.100)"
                        className="flex-1"
                      />
                      <Button onClick={addIpAddress} className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white">
                        Add IP
                      </Button>
                    </div>
                    <div className="space-y-2">
                      {ipAddresses.map((ip, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-700 rounded-lg">
                          <span className="font-mono text-sm text-slate-700 dark:text-slate-300">{ip}</span>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => removeIpAddress(ip)}
                            className="text-red-600 hover:text-red-700 hover:bg-red-50"
                          >
                            Remove
                          </Button>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Save Settings Button */}
            <div className="flex justify-center mt-8">
              <Button className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white px-8 py-3">
                <CheckCircle className="h-4 w-4 mr-2" />
                SAVE SECURITY SETTINGS
              </Button>
            </div>
          </div>
        </div>
      </div>
      </div>
    </AdminLayout>
  )
}

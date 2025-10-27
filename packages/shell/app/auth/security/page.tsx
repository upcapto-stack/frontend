'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import { Shield,
  Key,
  Clock,
  Smartphone,
  Mail,
  AlertTriangle,
  CheckCircle,
  Save,
  Eye,
  EyeOff,
  User,
  Users,
  Settings,
  Check,
  Activity} from 'lucide-react'

export default function SecuritySettingsPage() {
  const [isLoading, setIsLoading] = useState(false)
  const [passwordPolicy, setPasswordPolicy] = useState({
    minLength: 8,
    requireUppercase: true,
    requireLowercase: true,
    requireNumbers: true,
    requireSpecialChars: true,
    passwordExpiry: 90,
    preventReuse: true,
    reuseCount: 5
  })

  const [sessionSettings, setSessionSettings] = useState({
    sessionTimeout: 30,
    maxConcurrentSessions: 3,
    forceLogoutOnPasswordChange: true,
    forceLogoutOnSuspiciousActivity: true
  })

  const [twoFactorSettings, setTwoFactorSettings] = useState({
    enableForAllUsers: false,
    requireForAdmin: true,
    requireForFinancial: true,
    smsEnabled: true,
    emailEnabled: true,
    authenticatorEnabled: true,
    hardwareTokenEnabled: false
  })

  const [ipWhitelist, setIpWhitelist] = useState({
    enabled: false,
    addresses: ['192.168.1.0/24', '10.0.0.0/8'],
    newAddress: ''
  })

  const handlePasswordPolicyChange = (field: string, value: any) => {
    setPasswordPolicy(prev => ({ ...prev, [field]: value }))
  }

  const handleSessionSettingsChange = (field: string, value: any) => {
    setSessionSettings(prev => ({ ...prev, [field]: value }))
  }

  const handleTwoFactorChange = (field: string, value: any) => {
    setTwoFactorSettings(prev => ({ ...prev, [field]: value }))
  }

  const handleIpWhitelistChange = (field: string, value: any) => {
    setIpWhitelist(prev => ({ ...prev, [field]: value }))
  }

  const addIpAddress = () => {
    if (ipWhitelist.newAddress.trim()) {
      setIpWhitelist(prev => ({
        ...prev,
        addresses: [...prev.addresses, prev.newAddress.trim()],
        newAddress: ''
      }))
    }
  }

  const removeIpAddress = (index: number) => {
    setIpWhitelist(prev => ({
      ...prev,
      addresses: prev.addresses.filter((_, i) => i !== index)
    }))
  }

  const handleSaveSettings = async () => {
    setIsLoading(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500))
      alert('Security settings saved successfully!')
    } catch (err) {
      alert('Failed to save settings. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 via-blue-50 to-indigo-100 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">🛡️ SECURITY SETTINGS</h1>
          <p className="text-gray-600">Configure system security policies and access controls</p>
        </div>

        <div className="space-y-8">
          {/* Password Policy */}
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Key className="h-5 w-5 mr-2" />
                PASSWORD POLICY
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label className="text-sm font-medium text-gray-700">Minimum Length:</Label>
                  <Input
                    type="number"
                    value={passwordPolicy.minLength}
                    onChange={(e) => handlePasswordPolicyChange('minLength', parseInt(e.target.value))}
                    className="border-2 border-gray-300 focus:border-blue-500"
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-sm font-medium text-gray-700">Password Expiry (days):</Label>
                  <Input
                    type="number"
                    value={passwordPolicy.passwordExpiry}
                    onChange={(e) => handlePasswordPolicyChange('passwordExpiry', parseInt(e.target.value))}
                    className="border-2 border-gray-300 focus:border-blue-500"
                  />
                </div>
              </div>

              <div className="mt-6 space-y-4">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    checked={passwordPolicy.requireUppercase}
                    onCheckedChange={(checked) => handlePasswordPolicyChange('requireUppercase', checked)}
                  />
                  <Label className="text-sm text-gray-700">Require uppercase letters</Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    checked={passwordPolicy.requireLowercase}
                    onCheckedChange={(checked) => handlePasswordPolicyChange('requireLowercase', checked)}
                  />
                  <Label className="text-sm text-gray-700">Require lowercase letters</Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    checked={passwordPolicy.requireNumbers}
                    onCheckedChange={(checked) => handlePasswordPolicyChange('requireNumbers', checked)}
                  />
                  <Label className="text-sm text-gray-700">Require numbers</Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    checked={passwordPolicy.requireSpecialChars}
                    onCheckedChange={(checked) => handlePasswordPolicyChange('requireSpecialChars', checked)}
                  />
                  <Label className="text-sm text-gray-700">Require special characters</Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    checked={passwordPolicy.preventReuse}
                    onCheckedChange={(checked) => handlePasswordPolicyChange('preventReuse', checked)}
                  />
                  <Label className="text-sm text-gray-700">Prevent password reuse (last {passwordPolicy.reuseCount} passwords)</Label>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Session Management */}
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Clock className="h-5 w-5 mr-2" />
                SESSION MANAGEMENT
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label className="text-sm font-medium text-gray-700">Session Timeout (minutes):</Label>
                  <Input
                    type="number"
                    value={sessionSettings.sessionTimeout}
                    onChange={(e) => handleSessionSettingsChange('sessionTimeout', parseInt(e.target.value))}
                    className="border-2 border-gray-300 focus:border-blue-500"
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-sm font-medium text-gray-700">Maximum Concurrent Sessions:</Label>
                  <Input
                    type="number"
                    value={sessionSettings.maxConcurrentSessions}
                    onChange={(e) => handleSessionSettingsChange('maxConcurrentSessions', parseInt(e.target.value))}
                    className="border-2 border-gray-300 focus:border-blue-500"
                  />
                </div>
              </div>

              <div className="mt-6 space-y-4">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    checked={sessionSettings.forceLogoutOnPasswordChange}
                    onCheckedChange={(checked) => handleSessionSettingsChange('forceLogoutOnPasswordChange', checked)}
                  />
                  <Label className="text-sm text-gray-700">Force logout on password change</Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    checked={sessionSettings.forceLogoutOnSuspiciousActivity}
                    onCheckedChange={(checked) => handleSessionSettingsChange('forceLogoutOnSuspiciousActivity', checked)}
                  />
                  <Label className="text-sm text-gray-700">Force logout on suspicious activity</Label>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Two-Factor Authentication */}
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Shield className="h-5 w-5 mr-2" />
                TWO-FACTOR AUTHENTICATION
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      checked={twoFactorSettings.enableForAllUsers}
                      onCheckedChange={(checked) => handleTwoFactorChange('enableForAllUsers', checked)}
                    />
                    <Label className="text-sm text-gray-700">Enable 2FA for all users</Label>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Checkbox
                      checked={twoFactorSettings.requireForAdmin}
                      onCheckedChange={(checked) => handleTwoFactorChange('requireForAdmin', checked)}
                    />
                    <Label className="text-sm text-gray-700">Require 2FA for admin users</Label>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Checkbox
                      checked={twoFactorSettings.requireForFinancial}
                      onCheckedChange={(checked) => handleTwoFactorChange('requireForFinancial', checked)}
                    />
                    <Label className="text-sm text-gray-700">Require 2FA for financial operations</Label>
                  </div>
                </div>

                <div className="border-t pt-6">
                  <h4 className="text-sm font-medium text-gray-700 mb-4">2FA Methods:</h4>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        checked={twoFactorSettings.smsEnabled}
                        onCheckedChange={(checked) => handleTwoFactorChange('smsEnabled', checked)}
                      />
                      <Label className="text-sm text-gray-700">SMS</Label>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Checkbox
                        checked={twoFactorSettings.emailEnabled}
                        onCheckedChange={(checked) => handleTwoFactorChange('emailEnabled', checked)}
                      />
                      <Label className="text-sm text-gray-700">Email</Label>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Checkbox
                        checked={twoFactorSettings.authenticatorEnabled}
                        onCheckedChange={(checked) => handleTwoFactorChange('authenticatorEnabled', checked)}
                      />
                      <Label className="text-sm text-gray-700">Authenticator App</Label>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Checkbox
                        checked={twoFactorSettings.hardwareTokenEnabled}
                        onCheckedChange={(checked) => handleTwoFactorChange('hardwareTokenEnabled', checked)}
                      />
                      <Label className="text-sm text-gray-700">Hardware Token</Label>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* IP Whitelisting */}
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Smartphone className="h-5 w-5 mr-2" />
                IP WHITELISTING
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-6">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    checked={ipWhitelist.enabled}
                    onCheckedChange={(checked) => handleIpWhitelistChange('enabled', checked)}
                  />
                  <Label className="text-sm text-gray-700">Enable IP whitelisting</Label>
                </div>

                {ipWhitelist.enabled && (
                  <div className="space-y-4">
                    <div>
                      <Label className="text-sm font-medium text-gray-700">Allowed IP Addresses:</Label>
                      <div className="mt-2 space-y-2">
                        {ipWhitelist.addresses.map((address, index) => (
                          <div key={index} className="flex items-center justify-between bg-gray-50 p-3 rounded-lg">
                            <span className="text-sm text-gray-700">{address}</span>
                            <Button
                              onClick={() => removeIpAddress(index)}
                              variant="outline"
                              size="sm"
                              className="text-red-600 hover:bg-red-50"
                            >
                              Remove
                            </Button>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex space-x-2">
                      <Input
                        placeholder="Add IP address (e.g., 192.168.1.0/24)"
                        value={ipWhitelist.newAddress}
                        onChange={(e) => handleIpWhitelistChange('newAddress', e.target.value)}
                        className="flex-1 border-2 border-gray-300 focus:border-blue-500"
                      />
                      <Button
                        onClick={addIpAddress}
                        className="bg-blue-600 hover:bg-blue-700 text-white"
                      >
                        Add
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Save Settings */}
          <Card className="shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">Save Security Settings</h3>
                  <p className="text-sm text-gray-600">Apply all security configuration changes</p>
                </div>
                <Button
                  onClick={handleSaveSettings}
                  disabled={isLoading}
                  className="bg-blue-600 hover:bg-blue-700 text-white"
                >
                  <Save className="h-4 w-4 mr-2" />
                  {isLoading ? 'Saving...' : 'Save Security Settings'}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Badge } from '@/components/ui/badge'
import { getErrorMessage } from '@/lib/api-utils'
import { apiClient } from '@etelios/shared'
import { fetchHrStoresWithParams, fetchRosterSettings } from '@/core/api'
import { 

  ArrowLeft,
  Save,
  Building2,
  Users,
  Clock,
  Settings,
  Plus,
  Edit,
  Trash2,
  AlertCircle,
  CheckCircle,
  Loader2
} from 'lucide-react'

interface RosterSettings {
  storeId: string
  storeName?: string
  minimumRequired: number
  maximumAllowed: number
  shiftRequirements: {
    morning: { min: number; max: number }
    evening: { min: number; max: number }
    night: { min: number; max: number }
  }
  utilizationRules: {
    enableAutoAllocation: boolean
    allowCrossStoreTransfer: boolean
    priorityLevel: 'low' | 'medium' | 'high'
    peakHoursMultiplier: number
    weekendMultiplier: number
  }
  businessHours: {
    openingTime: string
    closingTime: string
    workingDays: string[]
  }
  storeType?: 'retail' | 'warehouse' | 'office' | 'outlet' | 'flagship'
}

const WORKING_DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
const STORE_TYPES = ['retail', 'warehouse', 'office', 'outlet', 'flagship']
const PRIORITY_LEVELS = ['low', 'medium', 'high']

export default function RosterSettingsPage() {
  const [loading, setLoading] = useState(false)
  const [saving, setSaving] = useState(false)
  const [stores, setStores] = useState<Array<{ id: string; name: string; city?: string; state?: string }>>([])
  const [selectedStoreId, setSelectedStoreId] = useState<string>('')
  const [settings, setSettings] = useState<Record<string, RosterSettings>>({})
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null)

  useEffect(() => {
    fetchStores()
    fetchAllSettings()
  }, [])

  const fetchStores = async () => {
    try {
      setLoading(true)
      // OPTIMIZED: Use pagination for stores list
      const response = ({ data: await fetchHrStoresWithParams({ limit: 200, page: 1 } as any) } as any)
      const result = { success: true, data: response.data } as import('@/lib/api-utils').ApiResponse
      if (result.success && result.data) {
        const storesData = Array.isArray(result.data) ? result.data : (result.data.stores || [])
        setStores(storesData.map((s: any) => ({
          id: s.id || s.storeId || s.code || '',
          name: s.name || s.storeName || '',
          city: s.city || '',
          state: s.state || ''
        })).filter((s: any) => s.id && s.name))
      }
    } catch (error) {
      console.error('Error fetching stores:', error)
      setMessage({ type: 'error', text: getErrorMessage(error) })
      setTimeout(() => setMessage(null), 5000)
    } finally {
      setLoading(false)
    }
  }

  const fetchAllSettings = async () => {
    try {
      const response = ({ data: await fetchRosterSettings() } as any)
      const result = { success: true, data: response.data } as import('@/lib/api-utils').ApiResponse
      if (result.success && result.data) {
        const settingsData = Array.isArray(result.data) ? result.data : []
        const settingsMap: Record<string, RosterSettings> = {}
        settingsData.forEach((s: RosterSettings) => {
          settingsMap[s.storeId] = s
        })
        setSettings(settingsMap)
      }
    } catch (error) {
      console.error('Error fetching settings:', error)
    }
  }

  const getDefaultSettings = (storeId: string, storeName?: string): RosterSettings => ({
    storeId,
    storeName,
    minimumRequired: 3,
    maximumAllowed: 10,
    shiftRequirements: {
      morning: { min: 1, max: 5 },
      evening: { min: 1, max: 5 },
      night: { min: 1, max: 3 }
    },
    utilizationRules: {
      enableAutoAllocation: false,
      allowCrossStoreTransfer: true,
      priorityLevel: 'medium',
      peakHoursMultiplier: 1.5,
      weekendMultiplier: 1.2
    },
    businessHours: {
      openingTime: '09:00',
      closingTime: '18:00',
      workingDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
    },
    storeType: 'retail'
  })

  const getStoreSettings = (storeId: string): RosterSettings => {
    if (settings[storeId]) {
      return settings[storeId]
    }
    const store = stores.find(s => s.id === storeId)
    return getDefaultSettings(storeId, store?.name)
  }

  const handleSave = async (storeId: string) => {
    try {
      setSaving(true)
      const storeSettings = getStoreSettings(storeId)
      
      const response = await apiClient.post('/api/roster/settings', storeSettings)
      const result = { success: true, data: response.data } as import('@/lib/api-utils').ApiResponse

      if (result.success) {
        setSettings(prev => ({ ...prev, [storeId]: storeSettings }))
        setMessage({ type: 'success', text: `Settings saved for ${storeSettings.storeName || storeId}` })
        setTimeout(() => setMessage(null), 3000)
      } else {
        setMessage({ type: 'error', text: result.error || 'Failed to save settings' })
        setTimeout(() => setMessage(null), 5000)
      }
    } catch (error) {
      setMessage({ type: 'error', text: getErrorMessage(error) })
      setTimeout(() => setMessage(null), 5000)
    } finally {
      setSaving(false)
    }
  }

  const updateStoreSettings = (storeId: string, updates: Partial<RosterSettings>) => {
    const current = getStoreSettings(storeId)
    setSettings(prev => ({
      ...prev,
      [storeId]: { ...current, ...updates }
    }))
  }

  const selectedStore = stores.find(s => s.id === selectedStoreId)
  const currentSettings = selectedStoreId ? getStoreSettings(selectedStoreId) : null

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto w-full">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4">
              <Link href="/roster/unified">
                <Button variant="outline" className="flex items-center space-x-2">
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to Roster</span>
                </Button>
              </Link>
              <div className="flex items-center space-x-3">
                <Settings className="h-8 w-8 text-indigo-600 dark:text-indigo-400" />
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                  Roster Settings
                </h1>
              </div>
            </div>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-300">
            Configure manpower utilization settings for each store, branch, or office
          </p>
        </div>

        {/* Message Alert */}
        {message && (
          <div className={`mb-4 p-4 rounded-lg flex items-center gap-3 ${
            message.type === 'success' 
              ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400' 
              : 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-400'
          }`}>
            {message.type === 'success' ? (
              <CheckCircle className="w-5 h-5" />
            ) : (
              <AlertCircle className="w-5 h-5" />
            )}
            <span>{message.text}</span>
          </div>
        )}

        {/* Store Selection */}
        <Card className="mb-6 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700">
          <CardHeader>
            <CardTitle className="text-black dark:text-white">Select Store/Branch/Office</CardTitle>
            <CardDescription className="text-gray-600 dark:text-gray-300">
              Choose a store to configure its roster settings
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex gap-4">
              <div className="flex-1">
                <Label htmlFor="store-select" className="text-black dark:text-white">Store</Label>
                <Select value={selectedStoreId} onValueChange={setSelectedStoreId}>
                  <SelectTrigger id="store-select" className="bg-white dark:bg-slate-700 text-black dark:text-white">
                    <SelectValue placeholder="Select a store" />
                  </SelectTrigger>
                  <SelectContent className="bg-white dark:bg-slate-800">
                    {stores.map(store => (
                      <SelectItem key={store.id} value={store.id} className="text-black dark:text-white">
                        {store.name} {store.city && `(${store.city})`}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Settings Form */}
        {currentSettings && selectedStore && (
          <div className="space-y-6">
            {/* Basic Settings */}
            <Card className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700">
              <CardHeader>
                <CardTitle className="text-black dark:text-white flex items-center gap-2">
                  <Building2 className="w-5 h-5" />
                  Basic Manpower Settings
                </CardTitle>
                <CardDescription className="text-gray-600 dark:text-gray-300">
                  Configure minimum and maximum staff requirements
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="min-required" className="text-black dark:text-white">Minimum Required Staff</Label>
                    <Input
                      id="min-required"
                      type="number"
                      min="1"
                      value={currentSettings.minimumRequired}
                      onChange={(e) => updateStoreSettings(selectedStoreId, { minimumRequired: parseInt(e.target.value) || 1 })}
                      className="bg-white dark:bg-slate-700 text-black dark:text-white"
                    />
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Minimum staff needed at all times</p>
                  </div>
                  <div>
                    <Label htmlFor="max-allowed" className="text-black dark:text-white">Maximum Allowed Staff</Label>
                    <Input
                      id="max-allowed"
                      type="number"
                      min="1"
                      value={currentSettings.maximumAllowed}
                      onChange={(e) => updateStoreSettings(selectedStoreId, { maximumAllowed: parseInt(e.target.value) || 1 })}
                      className="bg-white dark:bg-slate-700 text-black dark:text-white"
                    />
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Maximum staff capacity</p>
                  </div>
                  <div>
                    <Label htmlFor="store-type" className="text-black dark:text-white">Store Type</Label>
                    <Select
                      value={currentSettings.storeType || 'retail'}
                      onValueChange={(value) => updateStoreSettings(selectedStoreId, { storeType: value as any })}
                    >
                      <SelectTrigger id="store-type" className="bg-white dark:bg-slate-700 text-black dark:text-white">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-white dark:bg-slate-800">
                        {STORE_TYPES.map(type => (
                          <SelectItem key={type} value={type} className="text-black dark:text-white capitalize">
                            {type}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Shift Requirements */}
            <Card className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700">
              <CardHeader>
                <CardTitle className="text-black dark:text-white flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  Shift Requirements
                </CardTitle>
                <CardDescription className="text-gray-600 dark:text-gray-300">
                  Configure minimum and maximum staff per shift
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {(['morning', 'evening', 'night'] as const).map(shift => (
                    <div key={shift} className="space-y-3">
                      <h4 className="font-semibold text-black dark:text-white capitalize">{shift} Shift</h4>
                      <div className="space-y-2">
                        <div>
                          <Label className="text-black dark:text-white">Min Staff</Label>
                          <Input
                            type="number"
                            min="0"
                            value={currentSettings.shiftRequirements[shift].min}
                            onChange={(e) => updateStoreSettings(selectedStoreId, {
                              shiftRequirements: {
                                ...currentSettings.shiftRequirements,
                                [shift]: {
                                  ...currentSettings.shiftRequirements[shift],
                                  min: parseInt(e.target.value) || 0
                                }
                              }
                            })}
                            className="bg-white dark:bg-slate-700 text-black dark:text-white"
                          />
                        </div>
                        <div>
                          <Label className="text-black dark:text-white">Max Staff</Label>
                          <Input
                            type="number"
                            min="0"
                            value={currentSettings.shiftRequirements[shift].max}
                            onChange={(e) => updateStoreSettings(selectedStoreId, {
                              shiftRequirements: {
                                ...currentSettings.shiftRequirements,
                                [shift]: {
                                  ...currentSettings.shiftRequirements[shift],
                                  max: parseInt(e.target.value) || 0
                                }
                              }
                            })}
                            className="bg-white dark:bg-slate-700 text-black dark:text-white"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Utilization Rules */}
            <Card className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700">
              <CardHeader>
                <CardTitle className="text-black dark:text-white flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  Utilization Rules
                </CardTitle>
                <CardDescription className="text-gray-600 dark:text-gray-300">
                  Configure automation and allocation rules
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="auto-allocation"
                      checked={currentSettings.utilizationRules.enableAutoAllocation}
                      onCheckedChange={(checked) => updateStoreSettings(selectedStoreId, {
                        utilizationRules: {
                          ...currentSettings.utilizationRules,
                          enableAutoAllocation: checked as boolean
                        }
                      })}
                    />
                    <Label htmlFor="auto-allocation" className="text-black dark:text-white cursor-pointer">
                      Enable Auto Allocation
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="cross-store"
                      checked={currentSettings.utilizationRules.allowCrossStoreTransfer}
                      onCheckedChange={(checked) => updateStoreSettings(selectedStoreId, {
                        utilizationRules: {
                          ...currentSettings.utilizationRules,
                          allowCrossStoreTransfer: checked as boolean
                        }
                      })}
                    />
                    <Label htmlFor="cross-store" className="text-black dark:text-white cursor-pointer">
                      Allow Cross-Store Transfer
                    </Label>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <Label className="text-black dark:text-white">Priority Level</Label>
                    <Select
                      value={currentSettings.utilizationRules.priorityLevel}
                      onValueChange={(value) => updateStoreSettings(selectedStoreId, {
                        utilizationRules: {
                          ...currentSettings.utilizationRules,
                          priorityLevel: value as 'low' | 'medium' | 'high'
                        }
                      })}
                    >
                      <SelectTrigger className="bg-white dark:bg-slate-700 text-black dark:text-white">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-white dark:bg-slate-800">
                        {PRIORITY_LEVELS.map(level => (
                          <SelectItem key={level} value={level} className="text-black dark:text-white capitalize">
                            {level}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label className="text-black dark:text-white">Peak Hours Multiplier</Label>
                    <Input
                      type="number"
                      step="0.1"
                      min="1"
                      value={currentSettings.utilizationRules.peakHoursMultiplier}
                      onChange={(e) => updateStoreSettings(selectedStoreId, {
                        utilizationRules: {
                          ...currentSettings.utilizationRules,
                          peakHoursMultiplier: parseFloat(e.target.value) || 1
                        }
                      })}
                      className="bg-white dark:bg-slate-700 text-black dark:text-white"
                    />
                  </div>
                  <div>
                    <Label className="text-black dark:text-white">Weekend Multiplier</Label>
                    <Input
                      type="number"
                      step="0.1"
                      min="1"
                      value={currentSettings.utilizationRules.weekendMultiplier}
                      onChange={(e) => updateStoreSettings(selectedStoreId, {
                        utilizationRules: {
                          ...currentSettings.utilizationRules,
                          weekendMultiplier: parseFloat(e.target.value) || 1
                        }
                      })}
                      className="bg-white dark:bg-slate-700 text-black dark:text-white"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Business Hours */}
            <Card className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700">
              <CardHeader>
                <CardTitle className="text-black dark:text-white">Business Hours</CardTitle>
                <CardDescription className="text-gray-600 dark:text-gray-300">
                  Configure store operating hours and working days
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label className="text-black dark:text-white">Opening Time</Label>
                    <Input
                      type="time"
                      value={currentSettings.businessHours.openingTime}
                      onChange={(e) => updateStoreSettings(selectedStoreId, {
                        businessHours: {
                          ...currentSettings.businessHours,
                          openingTime: e.target.value
                        }
                      })}
                      className="bg-white dark:bg-slate-700 text-black dark:text-white"
                    />
                  </div>
                  <div>
                    <Label className="text-black dark:text-white">Closing Time</Label>
                    <Input
                      type="time"
                      value={currentSettings.businessHours.closingTime}
                      onChange={(e) => updateStoreSettings(selectedStoreId, {
                        businessHours: {
                          ...currentSettings.businessHours,
                          closingTime: e.target.value
                        }
                      })}
                      className="bg-white dark:bg-slate-700 text-black dark:text-white"
                    />
                  </div>
                </div>
                <div>
                  <Label className="text-black dark:text-white mb-2 block">Working Days</Label>
                  <div className="flex flex-wrap gap-2">
                    {WORKING_DAYS.map(day => (
                      <div key={day} className="flex items-center space-x-2">
                        <Checkbox
                          id={`day-${day}`}
                          checked={currentSettings.businessHours.workingDays.includes(day)}
                          onCheckedChange={(checked) => {
                            const workingDays = checked
                              ? [...currentSettings.businessHours.workingDays, day]
                              : currentSettings.businessHours.workingDays.filter(d => d !== day)
                            updateStoreSettings(selectedStoreId, {
                              businessHours: {
                                ...currentSettings.businessHours,
                                workingDays
                              }
                            })
                          }}
                        />
                        <Label htmlFor={`day-${day}`} className="text-black dark:text-white cursor-pointer text-sm">
                          {day.substring(0, 3)}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Save Button */}
            <div className="flex justify-end">
              <Button
                onClick={() => handleSave(selectedStoreId)}
                disabled={saving}
                className="bg-indigo-600 hover:bg-indigo-700 text-white"
              >
                {saving ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4 mr-2" />
                    Save Settings
                  </>
                )}
              </Button>
            </div>
          </div>
        )}

        {!selectedStoreId && (
          <Card className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700">
            <CardContent className="p-8 text-center">
              <p className="text-gray-500 dark:text-gray-400">Please select a store to configure settings</p>
            </CardContent>
          </Card>
        )}
      </div>
    </AppLayout>
  )
}


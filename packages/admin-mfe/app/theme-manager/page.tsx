'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import AdminLayout from '@/components/layout/AdminLayout'
import { Palette, Globe, Settings, Save, RotateCcw, Eye, Download, Upload, Trash2, Plus, Check, X, Building2, Users, BarChart3, Shield, Edit, User, Star, X as XIcon, Settings as SettingsIcon, Eye as EyeIcon, Edit as EditIcon, Trash2 as TrashIcon, Plus as PlusIcon, Download as DownloadIcon, Upload as UploadIcon, User as UserIcon, Users as UsersIcon, Building2 as BuildingIcon, BarChart3 as BarChartIcon, Shield as ShieldIcon, Star as StarIcon, Globe as GlobeIcon, Check as CheckIcon } from 'lucide-react'

interface GlobalTheme {
  id: string
  name: string
  description: string
  primaryColor: string
  secondaryColor: string
  accentColor: string
  backgroundColor: string
  textColor: string
  logo: string
  favicon: string
  fontFamily: string
  fontSize: string
  borderRadius: string
  shadow: string
  customCSS: string
  isDefault: boolean
  createdAt: string
  updatedAt: string
}

interface TenantTheme {
  tenantId: string
  tenantName: string
  themeId: string
  customizations: {
    primaryColor?: string
    secondaryColor?: string
    logo?: string
    customCSS?: string
  }
}

export default function ThemeManagerPage() {
  const router = useRouter()
  const [globalThemes, setGlobalThemes] = useState<GlobalTheme[]>([])
  const [tenantThemes, setTenantThemes] = useState<TenantTheme[]>([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<'themes' | 'tenants' | 'settings'>('themes')
  const [showCreateTheme, setShowCreateTheme] = useState(false)
  const [editingTheme, setEditingTheme] = useState<GlobalTheme | null>(null)

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true)
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Demo global themes
      const demoGlobalThemes: GlobalTheme[] = [
        {
          id: '1',
          name: 'Etelios Default',
          description: 'Default theme for all tenants',
          primaryColor: '#3B82F6',
          secondaryColor: '#1E40AF',
          accentColor: '#10B981',
          backgroundColor: '#FFFFFF',
          textColor: '#1F2937',
          logo: '/etelios-logo.png',
          favicon: '/favicon.ico',
          fontFamily: 'Inter',
          fontSize: '16px',
          borderRadius: '8px',
          shadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
          customCSS: '',
          isDefault: true,
          createdAt: '2024-01-01',
          updatedAt: '2024-12-19'
        },
        {
          id: '2',
          name: 'Corporate Blue',
          description: 'Professional blue theme for corporate clients',
          primaryColor: '#1E40AF',
          secondaryColor: '#3B82F6',
          accentColor: '#06B6D4',
          backgroundColor: '#F8FAFC',
          textColor: '#1E293B',
          logo: '/etelios-logo.png',
          favicon: '/favicon.ico',
          fontFamily: 'Roboto',
          fontSize: '16px',
          borderRadius: '6px',
          shadow: '0 2px 4px -1px rgba(0, 0, 0, 0.1)',
          customCSS: '',
          isDefault: false,
          createdAt: '2024-02-15',
          updatedAt: '2024-12-19'
        },
        {
          id: '3',
          name: 'Modern Green',
          description: 'Fresh green theme for eco-friendly companies',
          primaryColor: '#059669',
          secondaryColor: '#10B981',
          accentColor: '#34D399',
          backgroundColor: '#FFFFFF',
          textColor: '#064E3B',
          logo: '/etelios-logo.png',
          favicon: '/favicon.ico',
          fontFamily: 'Poppins',
          fontSize: '16px',
          borderRadius: '12px',
          shadow: '0 8px 16px -4px rgba(0, 0, 0, 0.1)',
          customCSS: '',
          isDefault: false,
          createdAt: '2024-03-10',
          updatedAt: '2024-12-19'
        }
      ]

      // Demo tenant themes
      const demoTenantThemes: TenantTheme[] = [
        {
          tenantId: '1',
          tenantName: 'Acme Corporation',
          themeId: '2',
          customizations: {
            primaryColor: '#1E40AF',
            logo: '/acme-logo.png'
          }
        },
        {
          tenantId: '2',
          tenantName: 'TechStart Inc',
          themeId: '3',
          customizations: {
            primaryColor: '#059669',
            customCSS: '.header { background: linear-gradient(135deg, #059669, #10B981); }'
          }
        },
        {
          tenantId: '3',
          tenantName: 'Global Solutions Ltd',
          themeId: '1',
          customizations: {}
        }
      ]
      
      setGlobalThemes(demoGlobalThemes)
      setTenantThemes(demoTenantThemes)
      setLoading(false)
    }

    fetchData()
  }, [])

  const handleCreateTheme = () => {
    setShowCreateTheme(true)
  }

  const handleEditTheme = (theme: GlobalTheme) => {
    setEditingTheme(theme)
  }

  const handleDeleteTheme = (themeId: string) => {
    setGlobalThemes(prev => prev.filter(t => t.id !== themeId))
  }

  const handleSetDefault = (themeId: string) => {
    setGlobalThemes(prev => prev.map(t => ({ ...t, isDefault: t.id === themeId })))
  }

  const tabs = [
    { id: 'themes', label: 'Global Themes', icon: Palette },
    { id: 'tenants', label: 'Tenant Themes', icon: Building2 },
    { id: 'settings', label: 'Settings', icon: Settings }
  ]

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-200">Loading theme manager...</p>
          </div>
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout>
      <div className="p-4 sm:p-6 lg:p-8">
        {/* Header */}
        <div className="mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-white">
                Theme Manager
              </h1>
              <p className="text-gray-200 mt-2">
                Manage global themes and tenant customizations
              </p>
            </div>
            <div className="flex items-center space-x-3">
              <Button
                onClick={handleCreateTheme}
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                <Plus className="h-4 w-4 mr-2" />
                Create Theme
              </Button>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-6">
          <div className="border-b border-white/20">
            <nav className="-mb-px flex space-x-8 overflow-x-auto">
              {tabs.map((tab) => {
                const Icon = tab.icon
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as string)}
                    className={`flex items-center space-x-2 whitespace-nowrap py-2 px-1 border-b-2 font-medium text-sm ${
                      activeTab === tab.id
                        ? 'border-blue-500 text-blue-400 dark:text-blue-400'
                        : 'border-transparent text-gray-200 hover:text-gray-700 dark:hover:text-gray-200 hover:border-gray-300 dark:hover:border-gray-600'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{tab.label}</span>
                  </button>
                )
              })}
            </nav>
          </div>
        </div>

        {/* Content */}
        {activeTab === 'themes' && (
          <div className="space-y-6">
            {/* Global Themes Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {globalThemes.map((theme) => (
                <div key={theme.id} className="bg-white/10 backdrop-blur-sm rounded-lg shadow transition-colors">
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="text-lg font-semibold text-white">
                          {theme.name}
                        </h3>
                        <p className="text-sm text-gray-200">
                          {theme.description}
                        </p>
                      </div>
                      {theme.isDefault && (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400">
                          <Check className="h-3 w-3 mr-1" />
                          Default
                        </span>
                      )}
                    </div>

                    {/* Theme Preview */}
                    <div 
                      className="p-4 rounded-lg border mb-4"
                      style={{
                        backgroundColor: theme.backgroundColor,
                        color: theme.textColor,
                        fontFamily: theme.fontFamily,
                        fontSize: theme.fontSize,
                        borderRadius: theme.borderRadius,
                        boxShadow: theme.shadow
                      }}
                    >
                      <div className="flex items-center space-x-3 mb-3">
                        <img
                          src={theme.logo}
                          alt="Logo"
                          className="h-6 w-6 object-contain"
                        />
                        <span className="font-semibold">Preview</span>
                      </div>
                      <div className="space-y-2">
                        <div 
                          className="px-3 py-1 rounded text-white text-sm"
                          style={{ backgroundColor: theme.primaryColor }}
                        >
                          Primary
                        </div>
                        <div 
                          className="px-3 py-1 rounded text-white text-sm"
                          style={{ backgroundColor: theme.secondaryColor }}
                        >
                          Secondary
                        </div>
                        <div 
                          className="px-3 py-1 rounded text-white text-sm"
                          style={{ backgroundColor: theme.accentColor }}
                        >
                          Accent
                        </div>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center justify-between">
                      <div className="flex space-x-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleEditTheme(theme)}
                        >
                          Edit
                        </Button>
                        {!theme.isDefault && (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleSetDefault(theme.id)}
                          >
                            Set Default
                          </Button>
                        )}
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-xs text-gray-200">
                          {new Date(theme.updatedAt).toLocaleDateString()}
                        </span>
                        {!theme.isDefault && (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleDeleteTheme(theme.id)}
                            className="text-red-400 hover:text-red-700"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'tenants' && (
          <div className="space-y-6">
            {/* Tenant Themes Table */}
            <div className="bg-white/10 backdrop-blur-sm rounded-lg shadow overflow-hidden transition-colors">
              <div className="px-4 sm:px-6 py-4 border-b border-white/20">
                <h3 className="text-lg font-medium text-white">Tenant Theme Assignments</h3>
                <p className="text-sm text-gray-200">Manage which themes are assigned to tenants</p>
              </div>

              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                  <thead className="bg-white/5">
                    <tr>
                      <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-300 dark:text-gray-200 uppercase tracking-wider">
                        Tenant
                      </th>
                      <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-300 dark:text-gray-200 uppercase tracking-wider">
                        Assigned Theme
                      </th>
                      <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-300 dark:text-gray-200 uppercase tracking-wider">
                        Customizations
                      </th>
                      <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-300 dark:text-gray-200 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white/10 backdrop-blur-sm divide-y divide-gray-200 dark:divide-gray-700">
                    {tenantThemes.map((tenantTheme) => {
                      const assignedTheme = globalThemes.find(t => t.id === tenantTheme.themeId)
                      return (
                        <tr key={tenantTheme.tenantId} className="hover:bg-white/10">
                          <td className="px-4 sm:px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              <div className="flex-shrink-0 h-8 w-8 sm:h-10 sm:w-10">
                                <div className="h-8 w-8 sm:h-10 sm:w-10 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm">
                                  {tenantTheme.tenantName.charAt(0)}
                                </div>
                              </div>
                              <div className="ml-3 sm:ml-4">
                                <div className="text-sm font-medium text-white">
                                  {tenantTheme.tenantName}
                                </div>
                                <div className="text-sm text-gray-200">
                                  ID: {tenantTheme.tenantId}
                                </div>
                              </div>
                            </div>
                          </td>
                          <td className="px-4 sm:px-6 py-4 whitespace-nowrap">
                            {assignedTheme ? (
                              <div className="flex items-center space-x-3">
                                <div 
                                  className="w-4 h-4 rounded"
                                  style={{ backgroundColor: assignedTheme.primaryColor }}
                                ></div>
                                <span className="text-sm text-white">
                                  {assignedTheme.name}
                                </span>
                              </div>
                            ) : (
                              <span className="text-sm text-gray-200">No theme assigned</span>
                            )}
                          </td>
                          <td className="px-4 sm:px-6 py-4 whitespace-nowrap">
                            <div className="flex flex-wrap gap-1">
                              {tenantTheme.customizations.primaryColor && (
                                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400">
                                  Color
                                </span>
                              )}
                              {tenantTheme.customizations.logo && (
                                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400">
                                  Logo
                                </span>
                              )}
                              {tenantTheme.customizations.customCSS && (
                                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-400">
                                  CSS
                                </span>
                              )}
                              {Object.keys(tenantTheme.customizations).length === 0 && (
                                <span className="text-xs text-gray-200">None</span>
                              )}
                            </div>
                          </td>
                          <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-sm font-medium">
                            <div className="flex items-center space-x-2">
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => router.push(`/admin/tenants/${tenantTheme.tenantId}/branding`)}
                              >
                                <Palette className="h-4 w-4 mr-1" />
                                Customize
                              </Button>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => router.push(`/admin/tenants/${tenantTheme.tenantId}`)}
                              >
                                <Building2 className="h-4 w-4 mr-1" />
                                View
                              </Button>
                            </div>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="space-y-6">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg shadow p-6 transition-colors">
              <h3 className="text-lg font-semibold text-white mb-4">
                Global Theme Settings
              </h3>
              
              <div className="space-y-6">
                <div>
                  <Label className="text-sm font-medium text-gray-200">
                    Default Theme for New Tenants
                  </Label>
                  <select className="mt-2 block w-full px-3 py-2 border border-white/30 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 bg-white/20 text-white">
                    {globalThemes.map(theme => (
                      <option key={theme.id} value={theme.id}>
                        {theme.name} {theme.isDefault ? '(Default)' : ''}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <Label className="text-sm font-medium text-gray-200">
                    Allow Tenant Customizations
                  </Label>
                  <div className="mt-2 space-y-2">
                    <label className="flex items-center">
                      <input type="checkbox" defaultChecked className="rounded border-gray-300 text-blue-400 focus:ring-blue-500" />
                      <span className="ml-2 text-sm text-gray-200">Colors</span>
                    </label>
                    <label className="flex items-center">
                      <input type="checkbox" defaultChecked className="rounded border-gray-300 text-blue-400 focus:ring-blue-500" />
                      <span className="ml-2 text-sm text-gray-200">Logos</span>
                    </label>
                    <label className="flex items-center">
                      <input type="checkbox" className="rounded border-gray-300 text-blue-400 focus:ring-blue-500" />
                      <span className="ml-2 text-sm text-gray-200">Custom CSS</span>
                    </label>
                  </div>
                </div>

                <div>
                  <Label className="text-sm font-medium text-gray-200">
                    Theme Preview Mode
                  </Label>
                  <p className="mt-1 text-sm text-gray-200">
                    Allow tenants to preview themes before applying them
                  </p>
                  <label className="mt-2 flex items-center">
                    <input type="checkbox" defaultChecked className="rounded border-gray-300 text-blue-400 focus:ring-blue-500" />
                    <span className="ml-2 text-sm text-gray-200">Enable preview mode</span>
                  </label>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  )
}


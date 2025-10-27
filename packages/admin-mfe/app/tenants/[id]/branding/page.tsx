'use client'

import { useState, useEffect, use } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import AdminLayout from '@/components/layout/AdminLayout'
import { Palette, Upload, Save, RotateCcw, Eye, Download, Image, Type, Layout, ArrowLeft, Check, X, Plus, Trash2, Settings, X as XIcon, Settings as SettingsIcon, Eye as EyeIcon, Trash2 as TrashIcon, Plus as PlusIcon, Download as DownloadIcon, Upload as UploadIcon, Check as CheckIcon } from 'lucide-react'

interface BrandingSettings {
  id: string
  tenantId: string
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
  theme: 'light' | 'dark' | 'auto'
}

interface TenantBrandingPageProps {
  params: Promise<{ id: string }>
}

export default function TenantBrandingPage({ params }: TenantBrandingPageProps) {
  const router = useRouter()
  const resolvedParams = use(params)
  const [branding, setBranding] = useState<BrandingSettings | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [previewMode, setPreviewMode] = useState(false)
  const [activeTab, setActiveTab] = useState<'colors' | 'logo' | 'typography' | 'layout' | 'custom'>('colors')

  useEffect(() => {
    const fetchBranding = async () => {
      setLoading(true)
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Demo branding data
      const demoBranding: BrandingSettings = {
        id: '1',
        tenantId: resolvedParams.id,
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
        theme: 'light'
      }
      
      setBranding(demoBranding)
      setLoading(false)
    }

    fetchBranding()
  }, [resolvedParams.id])

  const handleSave = async () => {
    setSaving(true)
    await new Promise(resolve => setTimeout(resolve, 1000))
    setSaving(false)
    // Handle save logic here
  }

  const handleReset = () => {
    if (branding) {
      setBranding({
        ...branding,
        primaryColor: '#3B82F6',
        secondaryColor: '#1E40AF',
        accentColor: '#10B981',
        backgroundColor: '#FFFFFF',
        textColor: '#1F2937',
        fontFamily: 'Inter',
        fontSize: '16px',
        borderRadius: '8px',
        shadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
        customCSS: ''
      })
    }
  }

  const handleColorChange = (field: keyof BrandingSettings, value: string) => {
    if (branding) {
      setBranding({ ...branding, [field]: value })
    }
  }

  const handleLogoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file && branding) {
      const reader = new FileReader()
      reader.onload = (e) => {
        setBranding({ ...branding, logo: e.target?.result as string })
      }
      reader.readAsDataURL(file)
    }
  }

  const tabs = [
    { id: 'colors', label: 'Colors', icon: Palette },
    { id: 'logo', label: 'Logo & Images', icon: Image },
    { id: 'typography', label: 'Typography', icon: Type },
    { id: 'layout', label: 'Layout', icon: Layout },
    { id: 'custom', label: 'Custom CSS', icon: Plus }
  ]

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-200">Loading branding settings...</p>
          </div>
        </div>
      </AdminLayout>
    )
  }

  if (!branding) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <Palette className="mx-auto h-12 w-12 text-gray-200" />
            <h3 className="mt-2 text-sm font-medium text-white">Branding not found</h3>
            <p className="mt-1 text-sm text-gray-200">
              The branding settings for this tenant don&apos;t exist.
            </p>
            <div className="mt-6">
              <Button onClick={() => router.back()}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Go Back
              </Button>
            </div>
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
          <div className="flex items-center space-x-4 mb-4">
            <Button
              variant="outline"
              onClick={() => router.back()}
              className="flex items-center space-x-2"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back</span>
            </Button>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-white">
                Branding & Theme Management
              </h1>
              <p className="text-gray-200 mt-2">
                Customize colors, logos, and styling for this tenant
              </p>
            </div>
            <div className="flex items-center space-x-3">
              <Button
                variant="outline"
                onClick={() => setPreviewMode(!previewMode)}
                className="flex items-center space-x-2"
              >
                <Eye className="h-4 w-4" />
                <span>{previewMode ? 'Exit Preview' : 'Preview'}</span>
              </Button>
              <Button
                variant="outline"
                onClick={handleReset}
                className="flex items-center space-x-2"
              >
                <RotateCcw className="h-4 w-4" />
                <span>Reset</span>
              </Button>
              <Button
                onClick={handleSave}
                disabled={saving}
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                {saving ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Saving...
                  </>
                ) : (
                  <>
                    <Save className="h-4 w-4 mr-2" />
                    Save Changes
                  </>
                )}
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
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Settings Panel */}
          <div className="lg:col-span-2">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg shadow p-6 transition-colors">
              {/* Colors Tab */}
              {activeTab === 'colors' && (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-white">Color Palette</h3>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <Label className="text-sm font-medium text-gray-200">Primary Color</Label>
                      <div className="mt-2 flex items-center space-x-3">
                        <input
                          type="color"
                          value={branding.primaryColor}
                          onChange={(e) => handleColorChange('primaryColor', e.target.value)}
                          className="w-12 h-10 rounded border border-white/30 cursor-pointer"
                        />
                        <Input
                          value={branding.primaryColor}
                          onChange={(e) => handleColorChange('primaryColor', e.target.value)}
                          className="flex-1 bg-white/20 border-white/30 text-white"
                        />
                      </div>
                    </div>

                    <div>
                      <Label className="text-sm font-medium text-gray-200">Secondary Color</Label>
                      <div className="mt-2 flex items-center space-x-3">
                        <input
                          type="color"
                          value={branding.secondaryColor}
                          onChange={(e) => handleColorChange('secondaryColor', e.target.value)}
                          className="w-12 h-10 rounded border border-white/30 cursor-pointer"
                        />
                        <Input
                          value={branding.secondaryColor}
                          onChange={(e) => handleColorChange('secondaryColor', e.target.value)}
                          className="flex-1 bg-white/20 border-white/30 text-white"
                        />
                      </div>
                    </div>

                    <div>
                      <Label className="text-sm font-medium text-gray-200">Accent Color</Label>
                      <div className="mt-2 flex items-center space-x-3">
                        <input
                          type="color"
                          value={branding.accentColor}
                          onChange={(e) => handleColorChange('accentColor', e.target.value)}
                          className="w-12 h-10 rounded border border-white/30 cursor-pointer"
                        />
                        <Input
                          value={branding.accentColor}
                          onChange={(e) => handleColorChange('accentColor', e.target.value)}
                          className="flex-1 bg-white/20 border-white/30 text-white"
                        />
                      </div>
                    </div>

                    <div>
                      <Label className="text-sm font-medium text-gray-200">Background Color</Label>
                      <div className="mt-2 flex items-center space-x-3">
                        <input
                          type="color"
                          value={branding.backgroundColor}
                          onChange={(e) => handleColorChange('backgroundColor', e.target.value)}
                          className="w-12 h-10 rounded border border-white/30 cursor-pointer"
                        />
                        <Input
                          value={branding.backgroundColor}
                          onChange={(e) => handleColorChange('backgroundColor', e.target.value)}
                          className="flex-1 bg-white/20 border-white/30 text-white"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <Label className="text-sm font-medium text-gray-200">Theme Mode</Label>
                    <select
                      value={branding.theme}
                      onChange={(e) => handleColorChange('theme', e.target.value)}
                      className="mt-2 block w-full px-3 py-2 border border-white/30 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 bg-white/20 text-white"
                    >
                      <option value="light">Light Mode</option>
                      <option value="dark">Dark Mode</option>
                      <option value="auto">Auto (System)</option>
                    </select>
                  </div>
                </div>
              )}

              {/* Logo Tab */}
              {activeTab === 'logo' && (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-white">Logo & Images</h3>
                  
                  <div>
                    <Label className="text-sm font-medium text-gray-200">Company Logo</Label>
                    <div className="mt-2">
                      <div className="flex items-center space-x-4">
                        <div className="flex-shrink-0">
                          <img
                            src={branding.logo}
                            alt="Current Logo"
                            className="h-16 w-16 object-contain border border-white/30 rounded"
                          />
                        </div>
                        <div className="flex-1">
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleLogoUpload}
                            className="block w-full text-sm text-gray-200 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                          />
                          <p className="text-xs text-gray-200 mt-1">
                            Recommended: 200x200px, PNG or SVG format
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <Label className="text-sm font-medium text-gray-200">Favicon</Label>
                    <div className="mt-2">
                      <div className="flex items-center space-x-4">
                        <div className="flex-shrink-0">
                          <img
                            src={branding.favicon}
                            alt="Current Favicon"
                            className="h-8 w-8 object-contain border border-white/30 rounded"
                          />
                        </div>
                        <div className="flex-1">
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => {
                              const file = e.target.files?.[0]
                              if (file) {
                                const reader = new FileReader()
                                reader.onload = (e) => {
                                  setBranding({ ...branding, favicon: e.target?.result as string })
                                }
                                reader.readAsDataURL(file)
                              }
                            }}
                            className="block w-full text-sm text-gray-200 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                          />
                          <p className="text-xs text-gray-200 mt-1">
                            Recommended: 32x32px, ICO or PNG format
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Typography Tab */}
              {activeTab === 'typography' && (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-white">Typography Settings</h3>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <Label className="text-sm font-medium text-gray-200">Font Family</Label>
                      <select
                        value={branding.fontFamily}
                        onChange={(e) => handleColorChange('fontFamily', e.target.value)}
                        className="mt-2 block w-full px-3 py-2 border border-white/30 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 bg-white/20 text-white"
                      >
                        <option value="Inter">Inter</option>
                        <option value="Roboto">Roboto</option>
                        <option value="Open Sans">Open Sans</option>
                        <option value="Lato">Lato</option>
                        <option value="Poppins">Poppins</option>
                        <option value="Montserrat">Montserrat</option>
                      </select>
                    </div>

                    <div>
                      <Label className="text-sm font-medium text-gray-200">Base Font Size</Label>
                      <select
                        value={branding.fontSize}
                        onChange={(e) => handleColorChange('fontSize', e.target.value)}
                        className="mt-2 block w-full px-3 py-2 border border-white/30 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 bg-white/20 text-white"
                      >
                        <option value="14px">Small (14px)</option>
                        <option value="16px">Medium (16px)</option>
                        <option value="18px">Large (18px)</option>
                        <option value="20px">Extra Large (20px)</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {/* Layout Tab */}
              {activeTab === 'layout' && (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-white">Layout Settings</h3>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <Label className="text-sm font-medium text-gray-200">Border Radius</Label>
                      <select
                        value={branding.borderRadius}
                        onChange={(e) => handleColorChange('borderRadius', e.target.value)}
                        className="mt-2 block w-full px-3 py-2 border border-white/30 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 bg-white/20 text-white"
                      >
                        <option value="0px">None</option>
                        <option value="4px">Small</option>
                        <option value="8px">Medium</option>
                        <option value="12px">Large</option>
                        <option value="16px">Extra Large</option>
                      </select>
                    </div>

                    <div>
                      <Label className="text-sm font-medium text-gray-200">Shadow</Label>
                      <select
                        value={branding.shadow}
                        onChange={(e) => handleColorChange('shadow', e.target.value)}
                        className="mt-2 block w-full px-3 py-2 border border-white/30 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 bg-white/20 text-white"
                      >
                        <option value="none">None</option>
                        <option value="0 1px 3px rgba(0, 0, 0, 0.1)">Small</option>
                        <option value="0 4px 6px -1px rgba(0, 0, 0, 0.1)">Medium</option>
                        <option value="0 10px 15px -3px rgba(0, 0, 0, 0.1)">Large</option>
                        <option value="0 20px 25px -5px rgba(0, 0, 0, 0.1)">Extra Large</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {/* Custom CSS Tab */}
              {activeTab === 'custom' && (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-white">Custom CSS</h3>
                  
                  <div>
                    <Label className="text-sm font-medium text-gray-200">Custom Styles</Label>
                    <textarea
                      value={branding.customCSS}
                      onChange={(e) => handleColorChange('customCSS', e.target.value)}
                      rows={10}
                      className="mt-2 block w-full px-3 py-2 border border-white/30 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 bg-white/20 text-white font-mono text-sm"
                      placeholder="/* Add your custom CSS here */
.tenant-header {
  background-color: var(--primary-color);
}

.tenant-button {
  border-radius: var(--border-radius);
  box-shadow: var(--shadow);
}"
                    />
                    <p className="text-xs text-gray-200 mt-1">
                      Use CSS variables like --primary-color, --secondary-color, --accent-color, --border-radius, --shadow
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Preview Panel */}
          <div className="lg:col-span-1">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg shadow p-6 transition-colors sticky top-6">
              <h3 className="text-lg font-semibold text-white mb-4">Live Preview</h3>
              
              <div 
                className="border border-white/20 rounded-lg p-4 space-y-4"
                style={{
                  backgroundColor: branding.backgroundColor,
                  color: branding.textColor,
                  fontFamily: branding.fontFamily,
                  fontSize: branding.fontSize
                }}
              >
                {/* Header Preview */}
                <div 
                  className="p-3 rounded text-white"
                  style={{ 
                    backgroundColor: branding.primaryColor,
                    borderRadius: branding.borderRadius,
                    boxShadow: branding.shadow
                  }}
                >
                  <h4 className="font-semibold">Company Header</h4>
                </div>

                {/* Button Preview */}
                <div className="flex space-x-2">
                  <button
                    className="px-4 py-2 text-white rounded font-medium"
                    style={{
                      backgroundColor: branding.primaryColor,
                      borderRadius: branding.borderRadius,
                      boxShadow: branding.shadow
                    }}
                  >
                    Primary Button
                  </button>
                  <button
                    className="px-4 py-2 rounded font-medium border"
                    style={{
                      color: branding.primaryColor,
                      borderColor: branding.primaryColor,
                      borderRadius: branding.borderRadius,
                      boxShadow: branding.shadow
                    }}
                  >
                    Secondary Button
                  </button>
                </div>

                {/* Card Preview */}
                <div
                  className="p-4 border rounded"
                  style={{
                    borderColor: branding.secondaryColor,
                    borderRadius: branding.borderRadius,
                    boxShadow: branding.shadow
                  }}
                >
                  <h5 className="font-semibold mb-2">Sample Card</h5>
                  <p className="text-sm opacity-75">This is how your content will look with the current settings.</p>
                </div>

                {/* Logo Preview */}
                <div className="flex items-center space-x-3">
                  <img
                    src={branding.logo}
                    alt="Logo Preview"
                    className="h-8 w-8 object-contain"
                  />
                  <span className="font-semibold">Company Name</span>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-white/20">
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => {
                    // Download CSS variables
                    const css = `
:root {
  --primary-color: ${branding.primaryColor};
  --secondary-color: ${branding.secondaryColor};
  --accent-color: ${branding.accentColor};
  --background-color: ${branding.backgroundColor};
  --text-color: ${branding.textColor};
  --border-radius: ${branding.borderRadius};
  --shadow: ${branding.shadow};
  --font-family: ${branding.fontFamily};
  --font-size: ${branding.fontSize};
}
${branding.customCSS}
                    `.trim()
                    
                    const blob = new Blob([css], { type: 'text/css' })
                    const url = URL.createObjectURL(blob)
                    const a = document.createElement('a')
                    a.href = url
                    a.download = 'tenant-theme.css'
                    a.click()
                    URL.revokeObjectURL(url)
                  }}
                >
                  <Download className="h-4 w-4 mr-2" />
                  Download CSS
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}
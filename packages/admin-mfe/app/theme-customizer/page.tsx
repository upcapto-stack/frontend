'use client'

import { useState } from 'react'
import AdminLayout from '@/components/layout/AdminLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Palette, Save, RotateCcw, Eye, Upload, Download, Sparkles, Type, Layout, Settings, Settings as SettingsIcon, Eye as EyeIcon, Download as DownloadIcon, Upload as UploadIcon } from 'lucide-react'

export default function ThemeCustomizerPage() {
  const [theme, setTheme] = useState({
    primaryColor: '#3B82F6',
    secondaryColor: '#8B5CF6',
    accentColor: '#EC4899',
    backgroundColor: '#FFFFFF',
    textColor: '#1F2937',
    borderColor: '#E5E7EB',
    fontFamily: 'Inter',
    fontSize: '16px',
    borderRadius: '8px',
    logoUrl: ''
  })

  const [previewMode, setPreviewMode] = useState(false)

  const colorPresets = [
    { name: 'Blue & Purple', primary: '#3B82F6', secondary: '#8B5CF6', accent: '#EC4899' },
    { name: 'Green & Teal', primary: '#10B981', secondary: '#14B8A6', accent: '#06B6D4' },
    { name: 'Orange & Red', primary: '#F97316', secondary: '#EF4444', accent: '#F59E0B' },
    { name: 'Pink & Purple', primary: '#EC4899', secondary: '#A855F7', accent: '#8B5CF6' }
  ]

  const fontOptions = [
    'Inter',
    'Roboto',
    'Poppins',
    'Open Sans',
    'Montserrat',
    'Lato'
  ]

  const applyPreset = (preset: { name: string; colors: Record<string, string> }) => {
    setTheme({
      ...theme,
      primaryColor: preset.primary,
      secondaryColor: preset.secondary,
      accentColor: preset.accent
    })
  }

  return (
    <AdminLayout>
      <div className="p-6 bg-gradient-to-br from-blue-50/30 to-purple-50/30 dark:from-blue-900/10 dark:to-purple-900/10 min-h-screen">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4">
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent flex items-center">
                <Palette className="w-8 h-8 mr-3 text-blue-400" />
                Theme Customizer
              </h1>
              <p className="text-gray-200 mt-2 text-lg">
                Customize your brand colors, fonts, and visual identity
              </p>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" onClick={() => setPreviewMode(!previewMode)}>
                <Eye className="w-4 h-4 mr-2" />
                {previewMode ? 'Exit Preview' : 'Preview'}
              </Button>
              'use client'

import { useState } from 'react'
import AdminLayout from '@/components/layout/AdminLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Palette, Save, RotateCcw, Eye, Upload, Download, Sparkles, Type, Layout, Settings, Settings as SettingsIcon, Eye as EyeIcon, Download as DownloadIcon, Upload as UploadIcon } from 'lucide-react'

export default function ThemeCustomizerPage() {
  const [theme, setTheme] = useState({
    primaryColor: '#3B82F6',
    secondaryColor: '#8B5CF6',
    accentColor: '#EC4899',
    backgroundColor: '#FFFFFF',
    textColor: '#1F2937',
    borderColor: '#E5E7EB',
    fontFamily: 'Inter',
    fontSize: '16px',
    borderRadius: '8px',
    logoUrl: ''
  })

  const [previewMode, setPreviewMode] = useState(false)

  const colorPresets = [
    { name: 'Blue & Purple', primary: '#3B82F6', secondary: '#8B5CF6', accent: '#EC4899' },
    { name: 'Green & Teal', primary: '#10B981', secondary: '#14B8A6', accent: '#06B6D4' },
    { name: 'Orange & Red', primary: '#F97316', secondary: '#EF4444', accent: '#F59E0B' },
    { name: 'Pink & Purple', primary: '#EC4899', secondary: '#A855F7', accent: '#8B5CF6' }
  ]

  const fontOptions = [
    'Inter',
    'Roboto',
    'Poppins',
    'Open Sans',
    'Montserrat',
    'Lato'
  ]

  const applyPreset = (preset: { name: string; colors: Record<string, string> }) => {
    setTheme({
      ...theme,
      primaryColor: preset.primary,
      secondaryColor: preset.secondary,
      accentColor: preset.accent
    })
  }

  
  const handleRotateCcwclassNamew4h4mr2Reset = () => {
    console.log('<RotateCcw className="w-4 h-4 mr-2" />
                Reset clicked');
    // TODO: Implement <RotateCcw className="w-4 h-4 mr-2" />
                Reset functionality
  };
return (
    <AdminLayout>
      <div className="p-6 bg-gradient-to-br from-blue-50/30 to-purple-50/30 dark:from-blue-900/10 dark:to-purple-900/10 min-h-screen">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4">
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent flex items-center">
                <Palette className="w-8 h-8 mr-3 text-blue-400" />
                Theme Customizer
              </h1>
              <p className="text-gray-200 mt-2 text-lg">
                Customize your brand colors, fonts, and visual identity
              </p>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" onClick={() => setPreviewMode(!previewMode)}>
                <Eye className="w-4 h-4 mr-2" />
                {previewMode ? 'Exit Preview' : 'Preview'}
              </Button>
              <Buttonvariant="outline" onClick={handleRotateCcwclassNamew4h4mr2Reset}>
                <RotateCcw className="w-4 h-4 mr-2" />
                Reset
              </Button>
              <Button className="bg-gradient-to-r from-blue-600 to-purple-600">
                <Save className="w-4 h-4 mr-2" />
                Save Theme
              </Button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Customization Panel */}
          <div className="lg:col-span-2 space-y-6">
            <Tabs defaultValue="colors">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="colors">Colors</TabsTrigger>
                <TabsTrigger value="typography">Typography</TabsTrigger>
                <TabsTrigger value="branding">Branding</TabsTrigger>
              </TabsList>

              {/* Colors Tab */}
              <TabsContent value="colors" className="space-y-6">
                {/* Color Presets */}
                <Card>
                  <CardHeader>
                    <CardTitle>Color Presets</CardTitle>
                  </CardHeader>
                  <CardContent className="p-6">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {colorPresets.map((preset, idx) => (
                        <button
                          key={idx}
                          onClick={() => applyPreset(preset)}
                          className="p-4 rounded-lg border-2 border-white/20 hover:border-blue-500 transition-all group"
                        >
                          <div className="flex gap-2 mb-2">
                            <div className="h-8 w-8 rounded-full shadow-lg" style={{ backgroundColor: preset.primary }}></div>
                            <div className="h-8 w-8 rounded-full shadow-lg" style={{ backgroundColor: preset.secondary }}></div>
                            <div className="h-8 w-8 rounded-full shadow-lg" style={{ backgroundColor: preset.accent }}></div>
                          </div>
                          <p className="text-sm font-semibold text-white">{preset.name}</p>
                        </button>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Custom Colors */}
                <Card>
                  <CardHeader>
                    <CardTitle>Custom Colors</CardTitle>
                  </CardHeader>
                  <CardContent className="p-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <Label>Primary Color</Label>
                        <div className="flex gap-3 mt-2">
                          <input
                            type="color"
                            value={theme.primaryColor}
                            onChange={(e) => setTheme({ ...theme, primaryColor: e.target.value })}
                            className="h-12 w-24 rounded-lg cursor-pointer"
                          />
                          <Input
                            value={theme.primaryColor}
                            onChange={(e) => setTheme({ ...theme, primaryColor: e.target.value })}
                            className="flex-1"
                          />
                        </div>
                      </div>

                      <div>
                        <Label>Secondary Color</Label>
                        <div className="flex gap-3 mt-2">
                          <input
                            type="color"
                            value={theme.secondaryColor}
                            onChange={(e) => setTheme({ ...theme, secondaryColor: e.target.value })}
                            className="h-12 w-24 rounded-lg cursor-pointer"
                          />
                          <Input
                            value={theme.secondaryColor}
                            onChange={(e) => setTheme({ ...theme, secondaryColor: e.target.value })}
                            className="flex-1"
                          />
                        </div>
                      </div>

                      <div>
                        <Label>Accent Color</Label>
                        <div className="flex gap-3 mt-2">
                          <input
                            type="color"
                            value={theme.accentColor}
                            onChange={(e) => setTheme({ ...theme, accentColor: e.target.value })}
                            className="h-12 w-24 rounded-lg cursor-pointer"
                          />
                          <Input
                            value={theme.accentColor}
                            onChange={(e) => setTheme({ ...theme, accentColor: e.target.value })}
                            className="flex-1"
                          />
                        </div>
                      </div>

                      <div>
                        <Label>Background Color</Label>
                        <div className="flex gap-3 mt-2">
                          <input
                            type="color"
                            value={theme.backgroundColor}
                            onChange={(e) => setTheme({ ...theme, backgroundColor: e.target.value })}
                            className="h-12 w-24 rounded-lg cursor-pointer"
                          />
                          <Input
                            value={theme.backgroundColor}
                            onChange={(e) => setTheme({ ...theme, backgroundColor: e.target.value })}
                            className="flex-1"
                          />
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Typography Tab */}
              <TabsContent value="typography" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Font Settings</CardTitle>
                  </CardHeader>
                  <CardContent className="p-6">
                    <div className="space-y-6">
                      <div>
                        <Label>Font Family</Label>
                        <select
                          value={theme.fontFamily}
                          onChange={(e) => setTheme({ ...theme, fontFamily: e.target.value })}
                          className="w-full mt-2 px-4 py-3 border border-white/30 rounded-lg"
                        >
                          {fontOptions.map(font => (
                            <option key={font} value={font} style={{ fontFamily: font }}>
                              {font}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <Label>Base Font Size</Label>
                        <select
                          value={theme.fontSize}
                          onChange={(e) => setTheme({ ...theme, fontSize: e.target.value })}
                          className="w-full mt-2 px-4 py-3 border border-white/30 rounded-lg"
                        >
                          <option value="14px">Small (14px)</option>
                          <option value="16px">Medium (16px)</option>
                          <option value="18px">Large (18px)</option>
                        </select>
                      </div>

                      <div>
                        <Label>Border Radius</Label>
                        <select
                          value={theme.borderRadius}
                          onChange={(e) => setTheme({ ...theme, borderRadius: e.target.value })}
                          className="w-full mt-2 px-4 py-3 border border-white/30 rounded-lg"
                        >
                          <option value="4px">Sharp (4px)</option>
                          <option value="8px">Rounded (8px)</option>
                          <option value="12px">Soft (12px)</option>
                          <option value="16px">Very Soft (16px)</option>
                        </select>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Branding Tab */}
              <TabsContent value="branding" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Logo & Brand Assets</CardTitle>
                  </CardHeader>
                  <CardContent className="p-6">
                    <div className="space-y-6">
                      <div>
                        <Label>Company Logo</Label>
                        <div className="mt-2 border-2 border-dashed border-white/30 rounded-lg p-8 text-center">
                          <Upload className="h-12 w-12 mx-auto mb-3 text-gray-200" />
                          <p className="text-gray-200 mb-2">Drop logo here or click to upload</p>
                          <Button size="sm" variant="outline">
                            Choose File
                          </Button>
                        </div>
                      </div>

                      <div>
                        <Label>Favicon</Label>
                        <div className="mt-2 border-2 border-dashed border-white/30 rounded-lg p-8 text-center">
                          <Sparkles className="h-12 w-12 mx-auto mb-3 text-gray-200" />
                          <p className="text-gray-200 mb-2">Upload favicon (32x32 or 64x64)</p>
                          <Button size="sm" variant="outline">
                            Choose File
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Live Preview */}
          <div>
            <Card className="sticky top-24">
              <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
                <CardTitle>Live Preview</CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                {/* Preview Card */}
                <div 
                  className="p-6 rounded-lg shadow-lg"
                  style={{
                    backgroundColor: theme.backgroundColor,
                    color: theme.textColor,
                    fontFamily: theme.fontFamily,
                    fontSize: theme.fontSize,
                    borderRadius: theme.borderRadius
                  }}
                >
                  <h3 className="text-2xl font-bold mb-4" style={{ color: theme.primaryColor }}>
                    Sample Heading
                  </h3>
                  <p className="mb-4">
                    This is how your content will look with the selected theme settings.
                  </p>
                  <div className="flex gap-2">
                    <button
                      className="px-4 py-2 rounded text-white font-semibold"
                      style={{
                        background: `linear-gradient(to right, ${theme.primaryColor}, ${theme.secondaryColor})`,
                        borderRadius: theme.borderRadius
                      }}
                    >
                      Primary Button
                    </button>
                    <button
                      className="px-4 py-2 rounded font-semibold"
                      style={{
                        border: `2px solid ${theme.primaryColor}`,
                        color: theme.primaryColor,
                        borderRadius: theme.borderRadius
                      }}
                    >
                      Secondary
                    </button>
                  </div>
                </div>

                {/* Color Swatches */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                    <span className="text-sm font-semibold">Primary</span>
                    <div className="h-8 w-8 rounded shadow-lg" style={{ backgroundColor: theme.primaryColor }}></div>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                    <span className="text-sm font-semibold">Secondary</span>
                    <div className="h-8 w-8 rounded shadow-lg" style={{ backgroundColor: theme.secondaryColor }}></div>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                    <span className="text-sm font-semibold">Accent</span>
                    <div className="h-8 w-8 rounded shadow-lg" style={{ backgroundColor: theme.accentColor }}></div>
                  </div>
                </div>

                {/* Typography Preview */}
                <div className="p-4 bg-white/5 rounded-lg">
                  <p className="text-sm text-gray-200 mb-2">Font Preview</p>
                  <p className="text-xl font-bold" style={{ fontFamily: theme.fontFamily }}>
                    The quick brown fox jumps over the lazy dog
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}

              'use client'

import { useState } from 'react'
import AdminLayout from '@/components/layout/AdminLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Palette, Save, RotateCcw, Eye, Upload, Download, Sparkles, Type, Layout, Settings, Settings as SettingsIcon, Eye as EyeIcon, Download as DownloadIcon, Upload as UploadIcon } from 'lucide-react'

export default function ThemeCustomizerPage() {
  const [theme, setTheme] = useState({
    primaryColor: '#3B82F6',
    secondaryColor: '#8B5CF6',
    accentColor: '#EC4899',
    backgroundColor: '#FFFFFF',
    textColor: '#1F2937',
    borderColor: '#E5E7EB',
    fontFamily: 'Inter',
    fontSize: '16px',
    borderRadius: '8px',
    logoUrl: ''
  })

  const [previewMode, setPreviewMode] = useState(false)

  const colorPresets = [
    { name: 'Blue & Purple', primary: '#3B82F6', secondary: '#8B5CF6', accent: '#EC4899' },
    { name: 'Green & Teal', primary: '#10B981', secondary: '#14B8A6', accent: '#06B6D4' },
    { name: 'Orange & Red', primary: '#F97316', secondary: '#EF4444', accent: '#F59E0B' },
    { name: 'Pink & Purple', primary: '#EC4899', secondary: '#A855F7', accent: '#8B5CF6' }
  ]

  const fontOptions = [
    'Inter',
    'Roboto',
    'Poppins',
    'Open Sans',
    'Montserrat',
    'Lato'
  ]

  const applyPreset = (preset: { name: string; colors: Record<string, string> }) => {
    setTheme({
      ...theme,
      primaryColor: preset.primary,
      secondaryColor: preset.secondary,
      accentColor: preset.accent
    })
  }

  
  const handleSaveclassNamew4h4mr2SaveTheme = () => {
    console.log('<Save className="w-4 h-4 mr-2" />
                Save Theme clicked');
    // TODO: Implement <Save className="w-4 h-4 mr-2" />
                Save Theme functionality
  };
return (
    <AdminLayout>
      <div className="p-6 bg-gradient-to-br from-blue-50/30 to-purple-50/30 dark:from-blue-900/10 dark:to-purple-900/10 min-h-screen">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4">
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent flex items-center">
                <Palette className="w-8 h-8 mr-3 text-blue-400" />
                Theme Customizer
              </h1>
              <p className="text-gray-200 mt-2 text-lg">
                Customize your brand colors, fonts, and visual identity
              </p>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" onClick={() => setPreviewMode(!previewMode)}>
                <Eye className="w-4 h-4 mr-2" />
                {previewMode ? 'Exit Preview' : 'Preview'}
              </Button>
              <Button variant="outline">
                <RotateCcw className="w-4 h-4 mr-2" />
                Reset
              </Button>
              <ButtonclassName="bg-gradient-to-r from-blue-600 to-purple-600" onClick={handleSaveclassNamew4h4mr2SaveTheme}>
                <Save className="w-4 h-4 mr-2" />
                Save Theme
              </Button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Customization Panel */}
          <div className="lg:col-span-2 space-y-6">
            <Tabs defaultValue="colors">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="colors">Colors</TabsTrigger>
                <TabsTrigger value="typography">Typography</TabsTrigger>
                <TabsTrigger value="branding">Branding</TabsTrigger>
              </TabsList>

              {/* Colors Tab */}
              <TabsContent value="colors" className="space-y-6">
                {/* Color Presets */}
                <Card>
                  <CardHeader>
                    <CardTitle>Color Presets</CardTitle>
                  </CardHeader>
                  <CardContent className="p-6">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {colorPresets.map((preset, idx) => (
                        <button
                          key={idx}
                          onClick={() => applyPreset(preset)}
                          className="p-4 rounded-lg border-2 border-white/20 hover:border-blue-500 transition-all group"
                        >
                          <div className="flex gap-2 mb-2">
                            <div className="h-8 w-8 rounded-full shadow-lg" style={{ backgroundColor: preset.primary }}></div>
                            <div className="h-8 w-8 rounded-full shadow-lg" style={{ backgroundColor: preset.secondary }}></div>
                            <div className="h-8 w-8 rounded-full shadow-lg" style={{ backgroundColor: preset.accent }}></div>
                          </div>
                          <p className="text-sm font-semibold text-white">{preset.name}</p>
                        </button>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Custom Colors */}
                <Card>
                  <CardHeader>
                    <CardTitle>Custom Colors</CardTitle>
                  </CardHeader>
                  <CardContent className="p-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <Label>Primary Color</Label>
                        <div className="flex gap-3 mt-2">
                          <input
                            type="color"
                            value={theme.primaryColor}
                            onChange={(e) => setTheme({ ...theme, primaryColor: e.target.value })}
                            className="h-12 w-24 rounded-lg cursor-pointer"
                          />
                          <Input
                            value={theme.primaryColor}
                            onChange={(e) => setTheme({ ...theme, primaryColor: e.target.value })}
                            className="flex-1"
                          />
                        </div>
                      </div>

                      <div>
                        <Label>Secondary Color</Label>
                        <div className="flex gap-3 mt-2">
                          <input
                            type="color"
                            value={theme.secondaryColor}
                            onChange={(e) => setTheme({ ...theme, secondaryColor: e.target.value })}
                            className="h-12 w-24 rounded-lg cursor-pointer"
                          />
                          <Input
                            value={theme.secondaryColor}
                            onChange={(e) => setTheme({ ...theme, secondaryColor: e.target.value })}
                            className="flex-1"
                          />
                        </div>
                      </div>

                      <div>
                        <Label>Accent Color</Label>
                        <div className="flex gap-3 mt-2">
                          <input
                            type="color"
                            value={theme.accentColor}
                            onChange={(e) => setTheme({ ...theme, accentColor: e.target.value })}
                            className="h-12 w-24 rounded-lg cursor-pointer"
                          />
                          <Input
                            value={theme.accentColor}
                            onChange={(e) => setTheme({ ...theme, accentColor: e.target.value })}
                            className="flex-1"
                          />
                        </div>
                      </div>

                      <div>
                        <Label>Background Color</Label>
                        <div className="flex gap-3 mt-2">
                          <input
                            type="color"
                            value={theme.backgroundColor}
                            onChange={(e) => setTheme({ ...theme, backgroundColor: e.target.value })}
                            className="h-12 w-24 rounded-lg cursor-pointer"
                          />
                          <Input
                            value={theme.backgroundColor}
                            onChange={(e) => setTheme({ ...theme, backgroundColor: e.target.value })}
                            className="flex-1"
                          />
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Typography Tab */}
              <TabsContent value="typography" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Font Settings</CardTitle>
                  </CardHeader>
                  <CardContent className="p-6">
                    <div className="space-y-6">
                      <div>
                        <Label>Font Family</Label>
                        <select
                          value={theme.fontFamily}
                          onChange={(e) => setTheme({ ...theme, fontFamily: e.target.value })}
                          className="w-full mt-2 px-4 py-3 border border-white/30 rounded-lg"
                        >
                          {fontOptions.map(font => (
                            <option key={font} value={font} style={{ fontFamily: font }}>
                              {font}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <Label>Base Font Size</Label>
                        <select
                          value={theme.fontSize}
                          onChange={(e) => setTheme({ ...theme, fontSize: e.target.value })}
                          className="w-full mt-2 px-4 py-3 border border-white/30 rounded-lg"
                        >
                          <option value="14px">Small (14px)</option>
                          <option value="16px">Medium (16px)</option>
                          <option value="18px">Large (18px)</option>
                        </select>
                      </div>

                      <div>
                        <Label>Border Radius</Label>
                        <select
                          value={theme.borderRadius}
                          onChange={(e) => setTheme({ ...theme, borderRadius: e.target.value })}
                          className="w-full mt-2 px-4 py-3 border border-white/30 rounded-lg"
                        >
                          <option value="4px">Sharp (4px)</option>
                          <option value="8px">Rounded (8px)</option>
                          <option value="12px">Soft (12px)</option>
                          <option value="16px">Very Soft (16px)</option>
                        </select>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Branding Tab */}
              <TabsContent value="branding" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Logo & Brand Assets</CardTitle>
                  </CardHeader>
                  <CardContent className="p-6">
                    <div className="space-y-6">
                      <div>
                        <Label>Company Logo</Label>
                        <div className="mt-2 border-2 border-dashed border-white/30 rounded-lg p-8 text-center">
                          <Upload className="h-12 w-12 mx-auto mb-3 text-gray-200" />
                          <p className="text-gray-200 mb-2">Drop logo here or click to upload</p>
                          <Button size="sm" variant="outline">
                            Choose File
                          </Button>
                        </div>
                      </div>

                      <div>
                        <Label>Favicon</Label>
                        <div className="mt-2 border-2 border-dashed border-white/30 rounded-lg p-8 text-center">
                          <Sparkles className="h-12 w-12 mx-auto mb-3 text-gray-200" />
                          <p className="text-gray-200 mb-2">Upload favicon (32x32 or 64x64)</p>
                          <Button size="sm" variant="outline">
                            Choose File
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Live Preview */}
          <div>
            <Card className="sticky top-24">
              <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
                <CardTitle>Live Preview</CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                {/* Preview Card */}
                <div 
                  className="p-6 rounded-lg shadow-lg"
                  style={{
                    backgroundColor: theme.backgroundColor,
                    color: theme.textColor,
                    fontFamily: theme.fontFamily,
                    fontSize: theme.fontSize,
                    borderRadius: theme.borderRadius
                  }}
                >
                  <h3 className="text-2xl font-bold mb-4" style={{ color: theme.primaryColor }}>
                    Sample Heading
                  </h3>
                  <p className="mb-4">
                    This is how your content will look with the selected theme settings.
                  </p>
                  <div className="flex gap-2">
                    <button
                      className="px-4 py-2 rounded text-white font-semibold"
                      style={{
                        background: `linear-gradient(to right, ${theme.primaryColor}, ${theme.secondaryColor})`,
                        borderRadius: theme.borderRadius
                      }}
                    >
                      Primary Button
                    </button>
                    <button
                      className="px-4 py-2 rounded font-semibold"
                      style={{
                        border: `2px solid ${theme.primaryColor}`,
                        color: theme.primaryColor,
                        borderRadius: theme.borderRadius
                      }}
                    >
                      Secondary
                    </button>
                  </div>
                </div>

                {/* Color Swatches */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                    <span className="text-sm font-semibold">Primary</span>
                    <div className="h-8 w-8 rounded shadow-lg" style={{ backgroundColor: theme.primaryColor }}></div>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                    <span className="text-sm font-semibold">Secondary</span>
                    <div className="h-8 w-8 rounded shadow-lg" style={{ backgroundColor: theme.secondaryColor }}></div>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                    <span className="text-sm font-semibold">Accent</span>
                    <div className="h-8 w-8 rounded shadow-lg" style={{ backgroundColor: theme.accentColor }}></div>
                  </div>
                </div>

                {/* Typography Preview */}
                <div className="p-4 bg-white/5 rounded-lg">
                  <p className="text-sm text-gray-200 mb-2">Font Preview</p>
                  <p className="text-xl font-bold" style={{ fontFamily: theme.fontFamily }}>
                    The quick brown fox jumps over the lazy dog
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}

            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Customization Panel */}
          <div className="lg:col-span-2 space-y-6">
            <Tabs defaultValue="colors">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="colors">Colors</TabsTrigger>
                <TabsTrigger value="typography">Typography</TabsTrigger>
                <TabsTrigger value="branding">Branding</TabsTrigger>
              </TabsList>

              {/* Colors Tab */}
              <TabsContent value="colors" className="space-y-6">
                {/* Color Presets */}
                <Card>
                  <CardHeader>
                    <CardTitle>Color Presets</CardTitle>
                  </CardHeader>
                  <CardContent className="p-6">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {colorPresets.map((preset, idx) => (
                        <button
                          key={idx}
                          onClick={() => applyPreset(preset)}
                          className="p-4 rounded-lg border-2 border-white/20 hover:border-blue-500 transition-all group"
                        >
                          <div className="flex gap-2 mb-2">
                            <div className="h-8 w-8 rounded-full shadow-lg" style={{ backgroundColor: preset.primary }}></div>
                            <div className="h-8 w-8 rounded-full shadow-lg" style={{ backgroundColor: preset.secondary }}></div>
                            <div className="h-8 w-8 rounded-full shadow-lg" style={{ backgroundColor: preset.accent }}></div>
                          </div>
                          <p className="text-sm font-semibold text-white">{preset.name}</p>
                        </button>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Custom Colors */}
                <Card>
                  <CardHeader>
                    <CardTitle>Custom Colors</CardTitle>
                  </CardHeader>
                  <CardContent className="p-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <Label>Primary Color</Label>
                        <div className="flex gap-3 mt-2">
                          <input
                            type="color"
                            value={theme.primaryColor}
                            onChange={(e) => setTheme({ ...theme, primaryColor: e.target.value })}
                            className="h-12 w-24 rounded-lg cursor-pointer"
                          />
                          <Input
                            value={theme.primaryColor}
                            onChange={(e) => setTheme({ ...theme, primaryColor: e.target.value })}
                            className="flex-1"
                          />
                        </div>
                      </div>

                      <div>
                        <Label>Secondary Color</Label>
                        <div className="flex gap-3 mt-2">
                          <input
                            type="color"
                            value={theme.secondaryColor}
                            onChange={(e) => setTheme({ ...theme, secondaryColor: e.target.value })}
                            className="h-12 w-24 rounded-lg cursor-pointer"
                          />
                          <Input
                            value={theme.secondaryColor}
                            onChange={(e) => setTheme({ ...theme, secondaryColor: e.target.value })}
                            className="flex-1"
                          />
                        </div>
                      </div>

                      <div>
                        <Label>Accent Color</Label>
                        <div className="flex gap-3 mt-2">
                          <input
                            type="color"
                            value={theme.accentColor}
                            onChange={(e) => setTheme({ ...theme, accentColor: e.target.value })}
                            className="h-12 w-24 rounded-lg cursor-pointer"
                          />
                          <Input
                            value={theme.accentColor}
                            onChange={(e) => setTheme({ ...theme, accentColor: e.target.value })}
                            className="flex-1"
                          />
                        </div>
                      </div>

                      <div>
                        <Label>Background Color</Label>
                        <div className="flex gap-3 mt-2">
                          <input
                            type="color"
                            value={theme.backgroundColor}
                            onChange={(e) => setTheme({ ...theme, backgroundColor: e.target.value })}
                            className="h-12 w-24 rounded-lg cursor-pointer"
                          />
                          <Input
                            value={theme.backgroundColor}
                            onChange={(e) => setTheme({ ...theme, backgroundColor: e.target.value })}
                            className="flex-1"
                          />
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Typography Tab */}
              <TabsContent value="typography" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Font Settings</CardTitle>
                  </CardHeader>
                  <CardContent className="p-6">
                    <div className="space-y-6">
                      <div>
                        <Label>Font Family</Label>
                        <select
                          value={theme.fontFamily}
                          onChange={(e) => setTheme({ ...theme, fontFamily: e.target.value })}
                          className="w-full mt-2 px-4 py-3 border border-white/30 rounded-lg"
                        >
                          {fontOptions.map(font => (
                            <option key={font} value={font} style={{ fontFamily: font }}>
                              {font}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <Label>Base Font Size</Label>
                        <select
                          value={theme.fontSize}
                          onChange={(e) => setTheme({ ...theme, fontSize: e.target.value })}
                          className="w-full mt-2 px-4 py-3 border border-white/30 rounded-lg"
                        >
                          <option value="14px">Small (14px)</option>
                          <option value="16px">Medium (16px)</option>
                          <option value="18px">Large (18px)</option>
                        </select>
                      </div>

                      <div>
                        <Label>Border Radius</Label>
                        <select
                          value={theme.borderRadius}
                          onChange={(e) => setTheme({ ...theme, borderRadius: e.target.value })}
                          className="w-full mt-2 px-4 py-3 border border-white/30 rounded-lg"
                        >
                          <option value="4px">Sharp (4px)</option>
                          <option value="8px">Rounded (8px)</option>
                          <option value="12px">Soft (12px)</option>
                          <option value="16px">Very Soft (16px)</option>
                        </select>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Branding Tab */}
              <TabsContent value="branding" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Logo & Brand Assets</CardTitle>
                  </CardHeader>
                  <CardContent className="p-6">
                    <div className="space-y-6">
                      <div>
                        <Label>Company Logo</Label>
                        <div className="mt-2 border-2 border-dashed border-white/30 rounded-lg p-8 text-center">
                          <Upload className="h-12 w-12 mx-auto mb-3 text-gray-200" />
                          <p className="text-gray-200 mb-2">Drop logo here or click to upload</p>
                          'use client'

import { useState } from 'react'
import AdminLayout from '@/components/layout/AdminLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Palette, Save, RotateCcw, Eye, Upload, Download, Sparkles, Type, Layout, Settings, Settings as SettingsIcon, Eye as EyeIcon, Download as DownloadIcon, Upload as UploadIcon } from 'lucide-react'

export default function ThemeCustomizerPage() {
  const [theme, setTheme] = useState({
    primaryColor: '#3B82F6',
    secondaryColor: '#8B5CF6',
    accentColor: '#EC4899',
    backgroundColor: '#FFFFFF',
    textColor: '#1F2937',
    borderColor: '#E5E7EB',
    fontFamily: 'Inter',
    fontSize: '16px',
    borderRadius: '8px',
    logoUrl: ''
  })

  const [previewMode, setPreviewMode] = useState(false)

  const colorPresets = [
    { name: 'Blue & Purple', primary: '#3B82F6', secondary: '#8B5CF6', accent: '#EC4899' },
    { name: 'Green & Teal', primary: '#10B981', secondary: '#14B8A6', accent: '#06B6D4' },
    { name: 'Orange & Red', primary: '#F97316', secondary: '#EF4444', accent: '#F59E0B' },
    { name: 'Pink & Purple', primary: '#EC4899', secondary: '#A855F7', accent: '#8B5CF6' }
  ]

  const fontOptions = [
    'Inter',
    'Roboto',
    'Poppins',
    'Open Sans',
    'Montserrat',
    'Lato'
  ]

  const applyPreset = (preset: { name: string; colors: Record<string, string> }) => {
    setTheme({
      ...theme,
      primaryColor: preset.primary,
      secondaryColor: preset.secondary,
      accentColor: preset.accent
    })
  }

  
  const handleChooseFile = () => {
    console.log('Choose File clicked');
    // TODO: Implement Choose File functionality
  };
return (
    <AdminLayout>
      <div className="p-6 bg-gradient-to-br from-blue-50/30 to-purple-50/30 dark:from-blue-900/10 dark:to-purple-900/10 min-h-screen">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4">
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent flex items-center">
                <Palette className="w-8 h-8 mr-3 text-blue-400" />
                Theme Customizer
              </h1>
              <p className="text-gray-200 mt-2 text-lg">
                Customize your brand colors, fonts, and visual identity
              </p>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" onClick={() => setPreviewMode(!previewMode)}>
                <Eye className="w-4 h-4 mr-2" />
                {previewMode ? 'Exit Preview' : 'Preview'}
              </Button>
              <Button variant="outline">
                <RotateCcw className="w-4 h-4 mr-2" />
                Reset
              </Button>
              <Button className="bg-gradient-to-r from-blue-600 to-purple-600">
                <Save className="w-4 h-4 mr-2" />
                Save Theme
              </Button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Customization Panel */}
          <div className="lg:col-span-2 space-y-6">
            <Tabs defaultValue="colors">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="colors">Colors</TabsTrigger>
                <TabsTrigger value="typography">Typography</TabsTrigger>
                <TabsTrigger value="branding">Branding</TabsTrigger>
              </TabsList>

              {/* Colors Tab */}
              <TabsContent value="colors" className="space-y-6">
                {/* Color Presets */}
                <Card>
                  <CardHeader>
                    <CardTitle>Color Presets</CardTitle>
                  </CardHeader>
                  <CardContent className="p-6">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {colorPresets.map((preset, idx) => (
                        <button
                          key={idx}
                          onClick={() => applyPreset(preset)}
                          className="p-4 rounded-lg border-2 border-white/20 hover:border-blue-500 transition-all group"
                        >
                          <div className="flex gap-2 mb-2">
                            <div className="h-8 w-8 rounded-full shadow-lg" style={{ backgroundColor: preset.primary }}></div>
                            <div className="h-8 w-8 rounded-full shadow-lg" style={{ backgroundColor: preset.secondary }}></div>
                            <div className="h-8 w-8 rounded-full shadow-lg" style={{ backgroundColor: preset.accent }}></div>
                          </div>
                          <p className="text-sm font-semibold text-white">{preset.name}</p>
                        </button>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Custom Colors */}
                <Card>
                  <CardHeader>
                    <CardTitle>Custom Colors</CardTitle>
                  </CardHeader>
                  <CardContent className="p-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <Label>Primary Color</Label>
                        <div className="flex gap-3 mt-2">
                          <input
                            type="color"
                            value={theme.primaryColor}
                            onChange={(e) => setTheme({ ...theme, primaryColor: e.target.value })}
                            className="h-12 w-24 rounded-lg cursor-pointer"
                          />
                          <Input
                            value={theme.primaryColor}
                            onChange={(e) => setTheme({ ...theme, primaryColor: e.target.value })}
                            className="flex-1"
                          />
                        </div>
                      </div>

                      <div>
                        <Label>Secondary Color</Label>
                        <div className="flex gap-3 mt-2">
                          <input
                            type="color"
                            value={theme.secondaryColor}
                            onChange={(e) => setTheme({ ...theme, secondaryColor: e.target.value })}
                            className="h-12 w-24 rounded-lg cursor-pointer"
                          />
                          <Input
                            value={theme.secondaryColor}
                            onChange={(e) => setTheme({ ...theme, secondaryColor: e.target.value })}
                            className="flex-1"
                          />
                        </div>
                      </div>

                      <div>
                        <Label>Accent Color</Label>
                        <div className="flex gap-3 mt-2">
                          <input
                            type="color"
                            value={theme.accentColor}
                            onChange={(e) => setTheme({ ...theme, accentColor: e.target.value })}
                            className="h-12 w-24 rounded-lg cursor-pointer"
                          />
                          <Input
                            value={theme.accentColor}
                            onChange={(e) => setTheme({ ...theme, accentColor: e.target.value })}
                            className="flex-1"
                          />
                        </div>
                      </div>

                      <div>
                        <Label>Background Color</Label>
                        <div className="flex gap-3 mt-2">
                          <input
                            type="color"
                            value={theme.backgroundColor}
                            onChange={(e) => setTheme({ ...theme, backgroundColor: e.target.value })}
                            className="h-12 w-24 rounded-lg cursor-pointer"
                          />
                          <Input
                            value={theme.backgroundColor}
                            onChange={(e) => setTheme({ ...theme, backgroundColor: e.target.value })}
                            className="flex-1"
                          />
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Typography Tab */}
              <TabsContent value="typography" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Font Settings</CardTitle>
                  </CardHeader>
                  <CardContent className="p-6">
                    <div className="space-y-6">
                      <div>
                        <Label>Font Family</Label>
                        <select
                          value={theme.fontFamily}
                          onChange={(e) => setTheme({ ...theme, fontFamily: e.target.value })}
                          className="w-full mt-2 px-4 py-3 border border-white/30 rounded-lg"
                        >
                          {fontOptions.map(font => (
                            <option key={font} value={font} style={{ fontFamily: font }}>
                              {font}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <Label>Base Font Size</Label>
                        <select
                          value={theme.fontSize}
                          onChange={(e) => setTheme({ ...theme, fontSize: e.target.value })}
                          className="w-full mt-2 px-4 py-3 border border-white/30 rounded-lg"
                        >
                          <option value="14px">Small (14px)</option>
                          <option value="16px">Medium (16px)</option>
                          <option value="18px">Large (18px)</option>
                        </select>
                      </div>

                      <div>
                        <Label>Border Radius</Label>
                        <select
                          value={theme.borderRadius}
                          onChange={(e) => setTheme({ ...theme, borderRadius: e.target.value })}
                          className="w-full mt-2 px-4 py-3 border border-white/30 rounded-lg"
                        >
                          <option value="4px">Sharp (4px)</option>
                          <option value="8px">Rounded (8px)</option>
                          <option value="12px">Soft (12px)</option>
                          <option value="16px">Very Soft (16px)</option>
                        </select>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Branding Tab */}
              <TabsContent value="branding" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Logo & Brand Assets</CardTitle>
                  </CardHeader>
                  <CardContent className="p-6">
                    <div className="space-y-6">
                      <div>
                        <Label>Company Logo</Label>
                        <div className="mt-2 border-2 border-dashed border-white/30 rounded-lg p-8 text-center">
                          <Upload className="h-12 w-12 mx-auto mb-3 text-gray-200" />
                          <p className="text-gray-200 mb-2">Drop logo here or click to upload</p>
                          <Buttonsize="sm" variant="outline" onClick={handleChooseFile}>
                            Choose File
                          </Button>
                        </div>
                      </div>

                      <div>
                        <Label>Favicon</Label>
                        <div className="mt-2 border-2 border-dashed border-white/30 rounded-lg p-8 text-center">
                          <Sparkles className="h-12 w-12 mx-auto mb-3 text-gray-200" />
                          <p className="text-gray-200 mb-2">Upload favicon (32x32 or 64x64)</p>
                          <Button size="sm" variant="outline">
                            Choose File
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Live Preview */}
          <div>
            <Card className="sticky top-24">
              <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
                <CardTitle>Live Preview</CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                {/* Preview Card */}
                <div 
                  className="p-6 rounded-lg shadow-lg"
                  style={{
                    backgroundColor: theme.backgroundColor,
                    color: theme.textColor,
                    fontFamily: theme.fontFamily,
                    fontSize: theme.fontSize,
                    borderRadius: theme.borderRadius
                  }}
                >
                  <h3 className="text-2xl font-bold mb-4" style={{ color: theme.primaryColor }}>
                    Sample Heading
                  </h3>
                  <p className="mb-4">
                    This is how your content will look with the selected theme settings.
                  </p>
                  <div className="flex gap-2">
                    <button
                      className="px-4 py-2 rounded text-white font-semibold"
                      style={{
                        background: `linear-gradient(to right, ${theme.primaryColor}, ${theme.secondaryColor})`,
                        borderRadius: theme.borderRadius
                      }}
                    >
                      Primary Button
                    </button>
                    <button
                      className="px-4 py-2 rounded font-semibold"
                      style={{
                        border: `2px solid ${theme.primaryColor}`,
                        color: theme.primaryColor,
                        borderRadius: theme.borderRadius
                      }}
                    >
                      Secondary
                    </button>
                  </div>
                </div>

                {/* Color Swatches */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                    <span className="text-sm font-semibold">Primary</span>
                    <div className="h-8 w-8 rounded shadow-lg" style={{ backgroundColor: theme.primaryColor }}></div>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                    <span className="text-sm font-semibold">Secondary</span>
                    <div className="h-8 w-8 rounded shadow-lg" style={{ backgroundColor: theme.secondaryColor }}></div>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                    <span className="text-sm font-semibold">Accent</span>
                    <div className="h-8 w-8 rounded shadow-lg" style={{ backgroundColor: theme.accentColor }}></div>
                  </div>
                </div>

                {/* Typography Preview */}
                <div className="p-4 bg-white/5 rounded-lg">
                  <p className="text-sm text-gray-200 mb-2">Font Preview</p>
                  <p className="text-xl font-bold" style={{ fontFamily: theme.fontFamily }}>
                    The quick brown fox jumps over the lazy dog
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}

                        </div>
                      </div>

                      <div>
                        <Label>Favicon</Label>
                        <div className="mt-2 border-2 border-dashed border-white/30 rounded-lg p-8 text-center">
                          <Sparkles className="h-12 w-12 mx-auto mb-3 text-gray-200" />
                          <p className="text-gray-200 mb-2">Upload favicon (32x32 or 64x64)</p>
                          'use client'

import { useState } from 'react'
import AdminLayout from '@/components/layout/AdminLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Palette, Save, RotateCcw, Eye, Upload, Download, Sparkles, Type, Layout, Settings, Settings as SettingsIcon, Eye as EyeIcon, Download as DownloadIcon, Upload as UploadIcon } from 'lucide-react'

export default function ThemeCustomizerPage() {
  const [theme, setTheme] = useState({
    primaryColor: '#3B82F6',
    secondaryColor: '#8B5CF6',
    accentColor: '#EC4899',
    backgroundColor: '#FFFFFF',
    textColor: '#1F2937',
    borderColor: '#E5E7EB',
    fontFamily: 'Inter',
    fontSize: '16px',
    borderRadius: '8px',
    logoUrl: ''
  })

  const [previewMode, setPreviewMode] = useState(false)

  const colorPresets = [
    { name: 'Blue & Purple', primary: '#3B82F6', secondary: '#8B5CF6', accent: '#EC4899' },
    { name: 'Green & Teal', primary: '#10B981', secondary: '#14B8A6', accent: '#06B6D4' },
    { name: 'Orange & Red', primary: '#F97316', secondary: '#EF4444', accent: '#F59E0B' },
    { name: 'Pink & Purple', primary: '#EC4899', secondary: '#A855F7', accent: '#8B5CF6' }
  ]

  const fontOptions = [
    'Inter',
    'Roboto',
    'Poppins',
    'Open Sans',
    'Montserrat',
    'Lato'
  ]

  const applyPreset = (preset: { name: string; colors: Record<string, string> }) => {
    setTheme({
      ...theme,
      primaryColor: preset.primary,
      secondaryColor: preset.secondary,
      accentColor: preset.accent
    })
  }

  
  const handleChooseFile = () => {
    console.log('Choose File clicked');
    // TODO: Implement Choose File functionality
  };
return (
    <AdminLayout>
      <div className="p-6 bg-gradient-to-br from-blue-50/30 to-purple-50/30 dark:from-blue-900/10 dark:to-purple-900/10 min-h-screen">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4">
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent flex items-center">
                <Palette className="w-8 h-8 mr-3 text-blue-400" />
                Theme Customizer
              </h1>
              <p className="text-gray-200 mt-2 text-lg">
                Customize your brand colors, fonts, and visual identity
              </p>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" onClick={() => setPreviewMode(!previewMode)}>
                <Eye className="w-4 h-4 mr-2" />
                {previewMode ? 'Exit Preview' : 'Preview'}
              </Button>
              <Button variant="outline">
                <RotateCcw className="w-4 h-4 mr-2" />
                Reset
              </Button>
              <Button className="bg-gradient-to-r from-blue-600 to-purple-600">
                <Save className="w-4 h-4 mr-2" />
                Save Theme
              </Button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Customization Panel */}
          <div className="lg:col-span-2 space-y-6">
            <Tabs defaultValue="colors">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="colors">Colors</TabsTrigger>
                <TabsTrigger value="typography">Typography</TabsTrigger>
                <TabsTrigger value="branding">Branding</TabsTrigger>
              </TabsList>

              {/* Colors Tab */}
              <TabsContent value="colors" className="space-y-6">
                {/* Color Presets */}
                <Card>
                  <CardHeader>
                    <CardTitle>Color Presets</CardTitle>
                  </CardHeader>
                  <CardContent className="p-6">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {colorPresets.map((preset, idx) => (
                        <button
                          key={idx}
                          onClick={() => applyPreset(preset)}
                          className="p-4 rounded-lg border-2 border-white/20 hover:border-blue-500 transition-all group"
                        >
                          <div className="flex gap-2 mb-2">
                            <div className="h-8 w-8 rounded-full shadow-lg" style={{ backgroundColor: preset.primary }}></div>
                            <div className="h-8 w-8 rounded-full shadow-lg" style={{ backgroundColor: preset.secondary }}></div>
                            <div className="h-8 w-8 rounded-full shadow-lg" style={{ backgroundColor: preset.accent }}></div>
                          </div>
                          <p className="text-sm font-semibold text-white">{preset.name}</p>
                        </button>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Custom Colors */}
                <Card>
                  <CardHeader>
                    <CardTitle>Custom Colors</CardTitle>
                  </CardHeader>
                  <CardContent className="p-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <Label>Primary Color</Label>
                        <div className="flex gap-3 mt-2">
                          <input
                            type="color"
                            value={theme.primaryColor}
                            onChange={(e) => setTheme({ ...theme, primaryColor: e.target.value })}
                            className="h-12 w-24 rounded-lg cursor-pointer"
                          />
                          <Input
                            value={theme.primaryColor}
                            onChange={(e) => setTheme({ ...theme, primaryColor: e.target.value })}
                            className="flex-1"
                          />
                        </div>
                      </div>

                      <div>
                        <Label>Secondary Color</Label>
                        <div className="flex gap-3 mt-2">
                          <input
                            type="color"
                            value={theme.secondaryColor}
                            onChange={(e) => setTheme({ ...theme, secondaryColor: e.target.value })}
                            className="h-12 w-24 rounded-lg cursor-pointer"
                          />
                          <Input
                            value={theme.secondaryColor}
                            onChange={(e) => setTheme({ ...theme, secondaryColor: e.target.value })}
                            className="flex-1"
                          />
                        </div>
                      </div>

                      <div>
                        <Label>Accent Color</Label>
                        <div className="flex gap-3 mt-2">
                          <input
                            type="color"
                            value={theme.accentColor}
                            onChange={(e) => setTheme({ ...theme, accentColor: e.target.value })}
                            className="h-12 w-24 rounded-lg cursor-pointer"
                          />
                          <Input
                            value={theme.accentColor}
                            onChange={(e) => setTheme({ ...theme, accentColor: e.target.value })}
                            className="flex-1"
                          />
                        </div>
                      </div>

                      <div>
                        <Label>Background Color</Label>
                        <div className="flex gap-3 mt-2">
                          <input
                            type="color"
                            value={theme.backgroundColor}
                            onChange={(e) => setTheme({ ...theme, backgroundColor: e.target.value })}
                            className="h-12 w-24 rounded-lg cursor-pointer"
                          />
                          <Input
                            value={theme.backgroundColor}
                            onChange={(e) => setTheme({ ...theme, backgroundColor: e.target.value })}
                            className="flex-1"
                          />
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Typography Tab */}
              <TabsContent value="typography" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Font Settings</CardTitle>
                  </CardHeader>
                  <CardContent className="p-6">
                    <div className="space-y-6">
                      <div>
                        <Label>Font Family</Label>
                        <select
                          value={theme.fontFamily}
                          onChange={(e) => setTheme({ ...theme, fontFamily: e.target.value })}
                          className="w-full mt-2 px-4 py-3 border border-white/30 rounded-lg"
                        >
                          {fontOptions.map(font => (
                            <option key={font} value={font} style={{ fontFamily: font }}>
                              {font}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <Label>Base Font Size</Label>
                        <select
                          value={theme.fontSize}
                          onChange={(e) => setTheme({ ...theme, fontSize: e.target.value })}
                          className="w-full mt-2 px-4 py-3 border border-white/30 rounded-lg"
                        >
                          <option value="14px">Small (14px)</option>
                          <option value="16px">Medium (16px)</option>
                          <option value="18px">Large (18px)</option>
                        </select>
                      </div>

                      <div>
                        <Label>Border Radius</Label>
                        <select
                          value={theme.borderRadius}
                          onChange={(e) => setTheme({ ...theme, borderRadius: e.target.value })}
                          className="w-full mt-2 px-4 py-3 border border-white/30 rounded-lg"
                        >
                          <option value="4px">Sharp (4px)</option>
                          <option value="8px">Rounded (8px)</option>
                          <option value="12px">Soft (12px)</option>
                          <option value="16px">Very Soft (16px)</option>
                        </select>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Branding Tab */}
              <TabsContent value="branding" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Logo & Brand Assets</CardTitle>
                  </CardHeader>
                  <CardContent className="p-6">
                    <div className="space-y-6">
                      <div>
                        <Label>Company Logo</Label>
                        <div className="mt-2 border-2 border-dashed border-white/30 rounded-lg p-8 text-center">
                          <Upload className="h-12 w-12 mx-auto mb-3 text-gray-200" />
                          <p className="text-gray-200 mb-2">Drop logo here or click to upload</p>
                          <Buttonsize="sm" variant="outline" onClick={handleChooseFile}>
                            Choose File
                          </Button>
                        </div>
                      </div>

                      <div>
                        <Label>Favicon</Label>
                        <div className="mt-2 border-2 border-dashed border-white/30 rounded-lg p-8 text-center">
                          <Sparkles className="h-12 w-12 mx-auto mb-3 text-gray-200" />
                          <p className="text-gray-200 mb-2">Upload favicon (32x32 or 64x64)</p>
                          <Button size="sm" variant="outline">
                            Choose File
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Live Preview */}
          <div>
            <Card className="sticky top-24">
              <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
                <CardTitle>Live Preview</CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                {/* Preview Card */}
                <div 
                  className="p-6 rounded-lg shadow-lg"
                  style={{
                    backgroundColor: theme.backgroundColor,
                    color: theme.textColor,
                    fontFamily: theme.fontFamily,
                    fontSize: theme.fontSize,
                    borderRadius: theme.borderRadius
                  }}
                >
                  <h3 className="text-2xl font-bold mb-4" style={{ color: theme.primaryColor }}>
                    Sample Heading
                  </h3>
                  <p className="mb-4">
                    This is how your content will look with the selected theme settings.
                  </p>
                  <div className="flex gap-2">
                    <button
                      className="px-4 py-2 rounded text-white font-semibold"
                      style={{
                        background: `linear-gradient(to right, ${theme.primaryColor}, ${theme.secondaryColor})`,
                        borderRadius: theme.borderRadius
                      }}
                    >
                      Primary Button
                    </button>
                    <button
                      className="px-4 py-2 rounded font-semibold"
                      style={{
                        border: `2px solid ${theme.primaryColor}`,
                        color: theme.primaryColor,
                        borderRadius: theme.borderRadius
                      }}
                    >
                      Secondary
                    </button>
                  </div>
                </div>

                {/* Color Swatches */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                    <span className="text-sm font-semibold">Primary</span>
                    <div className="h-8 w-8 rounded shadow-lg" style={{ backgroundColor: theme.primaryColor }}></div>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                    <span className="text-sm font-semibold">Secondary</span>
                    <div className="h-8 w-8 rounded shadow-lg" style={{ backgroundColor: theme.secondaryColor }}></div>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                    <span className="text-sm font-semibold">Accent</span>
                    <div className="h-8 w-8 rounded shadow-lg" style={{ backgroundColor: theme.accentColor }}></div>
                  </div>
                </div>

                {/* Typography Preview */}
                <div className="p-4 bg-white/5 rounded-lg">
                  <p className="text-sm text-gray-200 mb-2">Font Preview</p>
                  <p className="text-xl font-bold" style={{ fontFamily: theme.fontFamily }}>
                    The quick brown fox jumps over the lazy dog
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}

                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Live Preview */}
          <div>
            <Card className="sticky top-24">
              <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
                <CardTitle>Live Preview</CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                {/* Preview Card */}
                <div 
                  className="p-6 rounded-lg shadow-lg"
                  style={{
                    backgroundColor: theme.backgroundColor,
                    color: theme.textColor,
                    fontFamily: theme.fontFamily,
                    fontSize: theme.fontSize,
                    borderRadius: theme.borderRadius
                  }}
                >
                  <h3 className="text-2xl font-bold mb-4" style={{ color: theme.primaryColor }}>
                    Sample Heading
                  </h3>
                  <p className="mb-4">
                    This is how your content will look with the selected theme settings.
                  </p>
                  <div className="flex gap-2">
                    <button
                      className="px-4 py-2 rounded text-white font-semibold"
                      style={{
                        background: `linear-gradient(to right, ${theme.primaryColor}, ${theme.secondaryColor})`,
                        borderRadius: theme.borderRadius
                      }}
                    >
                      Primary Button
                    </button>
                    <button
                      className="px-4 py-2 rounded font-semibold"
                      style={{
                        border: `2px solid ${theme.primaryColor}`,
                        color: theme.primaryColor,
                        borderRadius: theme.borderRadius
                      }}
                    >
                      Secondary
                    </button>
                  </div>
                </div>

                {/* Color Swatches */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                    <span className="text-sm font-semibold">Primary</span>
                    <div className="h-8 w-8 rounded shadow-lg" style={{ backgroundColor: theme.primaryColor }}></div>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                    <span className="text-sm font-semibold">Secondary</span>
                    <div className="h-8 w-8 rounded shadow-lg" style={{ backgroundColor: theme.secondaryColor }}></div>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                    <span className="text-sm font-semibold">Accent</span>
                    <div className="h-8 w-8 rounded shadow-lg" style={{ backgroundColor: theme.accentColor }}></div>
                  </div>
                </div>

                {/* Typography Preview */}
                <div className="p-4 bg-white/5 rounded-lg">
                  <p className="text-sm text-gray-200 mb-2">Font Preview</p>
                  <p className="text-xl font-bold" style={{ fontFamily: theme.fontFamily }}>
                    The quick brown fox jumps over the lazy dog
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}

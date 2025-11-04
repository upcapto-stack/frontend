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
              <Button variant="outline">
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
              <Button variant="outline">
                <Upload className="w-4 h-4 mr-2" />
                Import
              </Button>
            </div>
          </div>
        </div>

        {/* Theme Customizer Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Theme Settings</CardTitle>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="colors" className="w-full">
                  <TabsList className="grid w-full grid-cols-4">
                    <TabsTrigger value="colors">Colors</TabsTrigger>
                    <TabsTrigger value="typography">Typography</TabsTrigger>
                    <TabsTrigger value="layout">Layout</TabsTrigger>
                    <TabsTrigger value="advanced">Advanced</TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="colors" className="space-y-4">
                    <div className="space-y-4">
                      <div>
                        <Label>Primary Color</Label>
                        <Input
                          type="color"
                          value={theme.primaryColor}
                          onChange={(e) => setTheme({ ...theme, primaryColor: e.target.value })}
                        />
                      </div>
                      <div>
                        <Label>Secondary Color</Label>
                        <Input
                          type="color"
                          value={theme.secondaryColor}
                          onChange={(e) => setTheme({ ...theme, secondaryColor: e.target.value })}
                        />
                      </div>
                      <div>
                        <Label>Accent Color</Label>
                        <Input
                          type="color"
                          value={theme.accentColor}
                          onChange={(e) => setTheme({ ...theme, accentColor: e.target.value })}
                        />
                      </div>
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="typography" className="space-y-4">
                    <div>
                      <Label>Font Family</Label>
                      <select
                        value={theme.fontFamily}
                        onChange={(e) => setTheme({ ...theme, fontFamily: e.target.value })}
                        className="w-full mt-1 px-3 py-2 border rounded-md"
                      >
                        {fontOptions.map(font => (
                          <option key={font} value={font}>{font}</option>
                        ))}
                      </select>
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="layout" className="space-y-4">
                    <p className="text-gray-600 dark:text-gray-400">Layout settings coming soon...</p>
                  </TabsContent>
                  
                  <TabsContent value="advanced" className="space-y-4">
                    <p className="text-gray-600 dark:text-gray-400">Advanced settings coming soon...</p>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>
          
          <div>
            <Card>
              <CardHeader>
                <CardTitle>Color Presets</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {colorPresets.map((preset, index) => (
                    <button
                      key={index}
                      onClick={() => applyPreset(preset as any)}
                      className="w-full p-3 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 text-left"
                    >
                      <div className="flex items-center space-x-2">
                        <div className="flex space-x-1">
                          <div className="w-4 h-4 rounded" style={{ backgroundColor: preset.primary }}></div>
                          <div className="w-4 h-4 rounded" style={{ backgroundColor: preset.secondary }}></div>
                          <div className="w-4 h-4 rounded" style={{ backgroundColor: preset.accent }}></div>
                        </div>
                        <span>{preset.name}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}
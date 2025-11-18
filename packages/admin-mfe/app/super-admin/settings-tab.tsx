'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Settings, Globe, Palette, Zap } from 'lucide-react'

export default function SettingsTab() {
  return (
    <div className="space-y-6">
      <div className="text-center py-12">
        <Settings className="h-16 w-16 text-gray-400 mx-auto mb-4" />
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
          Platform Settings & Configuration
        </h3>
        <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-md mx-auto">
          Global platform settings, feature flags, integrations, and customization options.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
          <Button className="h-24 flex-col space-y-2 bg-gradient-to-r from-blue-500 to-purple-600">
            <Settings className="h-6 w-6" />
            <span className="text-sm">Global Settings</span>
          </Button>
          <Button className="h-24 flex-col space-y-2 bg-gradient-to-r from-green-500 to-emerald-600">
            <Zap className="h-6 w-6" />
            <span className="text-sm">Feature Flags</span>
          </Button>
          <Button className="h-24 flex-col space-y-2 bg-gradient-to-r from-orange-500 to-red-600">
            <Globe className="h-6 w-6" />
            <span className="text-sm">Integrations</span>
          </Button>
          <Button className="h-24 flex-col space-y-2 bg-gradient-to-r from-purple-500 to-pink-600">
            <Palette className="h-6 w-6" />
            <span className="text-sm">Themes & Branding</span>
          </Button>
        </div>
      </div>
    </div>
  )
}

'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { 
  Settings,
  Users,
  Award,
  BarChart3,
  ArrowLeft,
  RefreshCw,
  Save,
  Plus,
  Edit,
  Trash2,
  CheckCircle,
  XCircle,
  AlertCircle,
  Target,
  Filter
} from 'lucide-react'

export default function CustomerSettings() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [autoSegmentation, setAutoSegmentation] = useState({
    enable: true,
    updateAutomatically: true,
    notifyOnChanges: true
  })

  useEffect(() => {
    setMounted(true)
  }, [])

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
  }

  const handleAutoSegmentationChange = (field: string, value: boolean) => {
    setAutoSegmentation(prev => ({ ...prev, [field]: value }))
  }

  const handleSave = () => {
    console.log('Saving settings:', autoSegmentation)
    alert('Settings saved!')
  }

  return (
    <div className={`min-h-screen ${darkMode ? 'dark bg-gray-900' : 'bg-white'}`}>
      {/* Header */}
      <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border-b sticky top-0 z-40`}>
        <div className="px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button
              variant="outline"
              onClick={() => router.back()}
              className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
            <div>
              <h1 className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                ⚙️ Customer Settings
              </h1>
              <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Complete customer configuration and customization
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Button
              variant="outline"
              size="sm"
              onClick={toggleDarkMode}
              className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}
            >
              {darkMode ? '☀️' : '🌙'}
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-6">
        {/* General Settings */}
        <Card className={`mb-8 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>General Settings</CardTitle>
            <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Configure customer fields and categories
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div>
                <Label className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Customer Fields:</Label>
                <div className={`mt-2 p-4 border rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Configure customer fields for data collection and management
                  </p>
                  'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { 
  Settings,
  Users,
  Award,
  BarChart3,
  ArrowLeft,
  RefreshCw,
  Save,
  Plus,
  Edit,
  Trash2,
  CheckCircle,
  XCircle,
  AlertCircle,
  Target,
  Filter
} from 'lucide-react'

export default function CustomerSettings() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [autoSegmentation, setAutoSegmentation] = useState({
    enable: true,
    updateAutomatically: true,
    notifyOnChanges: true
  })

  useEffect(() => {
    setMounted(true)
  }, [])

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
  }

  const handleAutoSegmentationChange = (field: string, value: boolean) => {
    setAutoSegmentation(prev => ({ ...prev, [field]: value }))
  }

  const handleSave = () => {
    console.log('Saving settings:', autoSegmentation)
    alert('Settings saved!')
  }

  
  const handleSettingsclassNameh4w4mr2ConfigureFields = () => {
    console.log('<Settings className="h-4 w-4 mr-2" />
                    Configure Fields clicked');
    // TODO: Implement <Settings className="h-4 w-4 mr-2" />
                    Configure Fields functionality
  };
return (
    <div className={`min-h-screen ${darkMode ? 'dark bg-gray-900' : 'bg-white'}`}>
      {/* Header */}
      <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border-b sticky top-0 z-40`}>
        <div className="px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button
              variant="outline"
              onClick={() => router.back()}
              className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
            <div>
              <h1 className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                ⚙️ Customer Settings
              </h1>
              <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Complete customer configuration and customization
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Button
              variant="outline"
              size="sm"
              onClick={toggleDarkMode}
              className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}
            >
              {darkMode ? '☀️' : '🌙'}
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-6">
        {/* General Settings */}
        <Card className={`mb-8 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>General Settings</CardTitle>
            <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Configure customer fields and categories
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div>
                <Label className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Customer Fields:</Label>
                <div className={`mt-2 p-4 border rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Configure customer fields for data collection and management
                  </p>
                  <Buttonvariant="outline" className="mt-2" size="sm" onClick={handleSettingsclassNameh4w4mr2ConfigureFields}>
                    <Settings className="h-4 w-4 mr-2" />
                    Configure Fields
                  </Button>
                </div>
              </div>

              <div>
                <Label className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Customer Categories:</Label>
                <div className={`mt-2 p-4 border rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Manage customer categories for better organization
                  </p>
                  <Button variant="outline" className="mt-2" size="sm">
                    <Users className="h-4 w-4 mr-2" />
                    Manage Categories
                  </Button>
                </div>
              </div>

              <div>
                <Label className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Customer Status:</Label>
                <div className={`mt-2 p-4 border rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Configure customer status options and workflows
                  </p>
                  <Button variant="outline" className="mt-2" size="sm">
                    <Target className="h-4 w-4 mr-2" />
                    Manage Status
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* VIP Settings */}
        <Card className={`mb-8 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>VIP Settings</CardTitle>
            <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Configure VIP tiers and benefits
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div>
                <Label className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>VIP Tiers:</Label>
                <div className={`mt-2 p-4 border rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Configure VIP tiers (Platinum, Gold, Silver) and their criteria
                  </p>
                  <Button variant="outline" className="mt-2" size="sm">
                    <Award className="h-4 w-4 mr-2" />
                    Configure Tiers
                  </Button>
                </div>
              </div>

              <div>
                <Label className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>VIP Benefits:</Label>
                <div className={`mt-2 p-4 border rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Manage VIP benefits and special privileges
                  </p>
                  <Button variant="outline" className="mt-2" size="sm">
                    <Award className="h-4 w-4 mr-2" />
                    Manage Benefits
                  </Button>
                </div>
              </div>

              <div>
                <Label className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>VIP Rules:</Label>
                <div className={`mt-2 p-4 border rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Configure VIP qualification rules and criteria
                  </p>
                  <Button variant="outline" className="mt-2" size="sm">
                    <Settings className="h-4 w-4 mr-2" />
                    Configure Rules
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Segment Settings */}
        <Card className={`mb-8 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Segment Settings</CardTitle>
            <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Configure automated segmentation
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div>
                <Label className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Auto Segmentation:</Label>
                <div className="mt-2 space-y-4">
                  <div className="flex items-center space-x-3">
                    <input
                      type="checkbox"
                      checked={autoSegmentation.enable}
                      onChange={(e) => handleAutoSegmentationChange('enable', e.target.checked)}
                      className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                    />
                    <span className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Enable auto segmentation</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <input
                      type="checkbox"
                      checked={autoSegmentation.updateAutomatically}
                      onChange={(e) => handleAutoSegmentationChange('updateAutomatically', e.target.checked)}
                      className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                    />
                    <span className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Update segments automatically</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <input
                      type="checkbox"
                      checked={autoSegmentation.notifyOnChanges}
                      onChange={(e) => handleAutoSegmentationChange('notifyOnChanges', e.target.checked)}
                      className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                    />
                    <span className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Notify on changes</span>
                  </div>
                </div>
              </div>

              <div>
                <Label className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Segment Rules:</Label>
                <div className={`mt-2 p-4 border rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Configure segment rules and criteria for automated customer segmentation
                  </p>
                  <Button variant="outline" className="mt-2" size="sm">
                    <BarChart3 className="h-4 w-4 mr-2" />
                    Configure Rules
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Save Settings */}
        <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardContent className="pt-6">
            <div className="flex items-center justify-center">
              <Button
                onClick={handleSave}
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3"
                size="lg"
              >
                <Save className="h-4 w-4 mr-2" />
                SAVE SETTINGS
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
                </div>
              </div>

              <div>
                <Label className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Customer Categories:</Label>
                <div className={`mt-2 p-4 border rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Manage customer categories for better organization
                  </p>
                  'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { 
  Settings,
  Users,
  Award,
  BarChart3,
  ArrowLeft,
  RefreshCw,
  Save,
  Plus,
  Edit,
  Trash2,
  CheckCircle,
  XCircle,
  AlertCircle,
  Target,
  Filter
} from 'lucide-react'

export default function CustomerSettings() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [autoSegmentation, setAutoSegmentation] = useState({
    enable: true,
    updateAutomatically: true,
    notifyOnChanges: true
  })

  useEffect(() => {
    setMounted(true)
  }, [])

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
  }

  const handleAutoSegmentationChange = (field: string, value: boolean) => {
    setAutoSegmentation(prev => ({ ...prev, [field]: value }))
  }

  const handleSave = () => {
    console.log('Saving settings:', autoSegmentation)
    alert('Settings saved!')
  }

  
  const handleUsersclassNameh4w4mr2ManageCategories = () => {
    console.log('<Users className="h-4 w-4 mr-2" />
                    Manage Categories clicked');
    // TODO: Implement <Users className="h-4 w-4 mr-2" />
                    Manage Categories functionality
  };
return (
    <div className={`min-h-screen ${darkMode ? 'dark bg-gray-900' : 'bg-white'}`}>
      {/* Header */}
      <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border-b sticky top-0 z-40`}>
        <div className="px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button
              variant="outline"
              onClick={() => router.back()}
              className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
            <div>
              <h1 className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                ⚙️ Customer Settings
              </h1>
              <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Complete customer configuration and customization
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Button
              variant="outline"
              size="sm"
              onClick={toggleDarkMode}
              className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}
            >
              {darkMode ? '☀️' : '🌙'}
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-6">
        {/* General Settings */}
        <Card className={`mb-8 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>General Settings</CardTitle>
            <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Configure customer fields and categories
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div>
                <Label className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Customer Fields:</Label>
                <div className={`mt-2 p-4 border rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Configure customer fields for data collection and management
                  </p>
                  <Button variant="outline" className="mt-2" size="sm">
                    <Settings className="h-4 w-4 mr-2" />
                    Configure Fields
                  </Button>
                </div>
              </div>

              <div>
                <Label className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Customer Categories:</Label>
                <div className={`mt-2 p-4 border rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Manage customer categories for better organization
                  </p>
                  <Buttonvariant="outline" className="mt-2" size="sm" onClick={handleUsersclassNameh4w4mr2ManageCategories}>
                    <Users className="h-4 w-4 mr-2" />
                    Manage Categories
                  </Button>
                </div>
              </div>

              <div>
                <Label className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Customer Status:</Label>
                <div className={`mt-2 p-4 border rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Configure customer status options and workflows
                  </p>
                  <Button variant="outline" className="mt-2" size="sm">
                    <Target className="h-4 w-4 mr-2" />
                    Manage Status
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* VIP Settings */}
        <Card className={`mb-8 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>VIP Settings</CardTitle>
            <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Configure VIP tiers and benefits
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div>
                <Label className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>VIP Tiers:</Label>
                <div className={`mt-2 p-4 border rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Configure VIP tiers (Platinum, Gold, Silver) and their criteria
                  </p>
                  <Button variant="outline" className="mt-2" size="sm">
                    <Award className="h-4 w-4 mr-2" />
                    Configure Tiers
                  </Button>
                </div>
              </div>

              <div>
                <Label className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>VIP Benefits:</Label>
                <div className={`mt-2 p-4 border rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Manage VIP benefits and special privileges
                  </p>
                  <Button variant="outline" className="mt-2" size="sm">
                    <Award className="h-4 w-4 mr-2" />
                    Manage Benefits
                  </Button>
                </div>
              </div>

              <div>
                <Label className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>VIP Rules:</Label>
                <div className={`mt-2 p-4 border rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Configure VIP qualification rules and criteria
                  </p>
                  <Button variant="outline" className="mt-2" size="sm">
                    <Settings className="h-4 w-4 mr-2" />
                    Configure Rules
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Segment Settings */}
        <Card className={`mb-8 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Segment Settings</CardTitle>
            <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Configure automated segmentation
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div>
                <Label className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Auto Segmentation:</Label>
                <div className="mt-2 space-y-4">
                  <div className="flex items-center space-x-3">
                    <input
                      type="checkbox"
                      checked={autoSegmentation.enable}
                      onChange={(e) => handleAutoSegmentationChange('enable', e.target.checked)}
                      className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                    />
                    <span className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Enable auto segmentation</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <input
                      type="checkbox"
                      checked={autoSegmentation.updateAutomatically}
                      onChange={(e) => handleAutoSegmentationChange('updateAutomatically', e.target.checked)}
                      className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                    />
                    <span className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Update segments automatically</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <input
                      type="checkbox"
                      checked={autoSegmentation.notifyOnChanges}
                      onChange={(e) => handleAutoSegmentationChange('notifyOnChanges', e.target.checked)}
                      className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                    />
                    <span className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Notify on changes</span>
                  </div>
                </div>
              </div>

              <div>
                <Label className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Segment Rules:</Label>
                <div className={`mt-2 p-4 border rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Configure segment rules and criteria for automated customer segmentation
                  </p>
                  <Button variant="outline" className="mt-2" size="sm">
                    <BarChart3 className="h-4 w-4 mr-2" />
                    Configure Rules
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Save Settings */}
        <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardContent className="pt-6">
            <div className="flex items-center justify-center">
              <Button
                onClick={handleSave}
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3"
                size="lg"
              >
                <Save className="h-4 w-4 mr-2" />
                SAVE SETTINGS
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
                </div>
              </div>

              <div>
                <Label className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Customer Status:</Label>
                <div className={`mt-2 p-4 border rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Configure customer status options and workflows
                  </p>
                  'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { 
  Settings,
  Users,
  Award,
  BarChart3,
  ArrowLeft,
  RefreshCw,
  Save,
  Plus,
  Edit,
  Trash2,
  CheckCircle,
  XCircle,
  AlertCircle,
  Target,
  Filter
} from 'lucide-react'

export default function CustomerSettings() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [autoSegmentation, setAutoSegmentation] = useState({
    enable: true,
    updateAutomatically: true,
    notifyOnChanges: true
  })

  useEffect(() => {
    setMounted(true)
  }, [])

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
  }

  const handleAutoSegmentationChange = (field: string, value: boolean) => {
    setAutoSegmentation(prev => ({ ...prev, [field]: value }))
  }

  const handleSave = () => {
    console.log('Saving settings:', autoSegmentation)
    alert('Settings saved!')
  }

  
  const handleTargetclassNameh4w4mr2ManageStatus = () => {
    console.log('<Target className="h-4 w-4 mr-2" />
                    Manage Status clicked');
    // TODO: Implement <Target className="h-4 w-4 mr-2" />
                    Manage Status functionality
  };
return (
    <div className={`min-h-screen ${darkMode ? 'dark bg-gray-900' : 'bg-white'}`}>
      {/* Header */}
      <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border-b sticky top-0 z-40`}>
        <div className="px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button
              variant="outline"
              onClick={() => router.back()}
              className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
            <div>
              <h1 className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                ⚙️ Customer Settings
              </h1>
              <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Complete customer configuration and customization
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Button
              variant="outline"
              size="sm"
              onClick={toggleDarkMode}
              className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}
            >
              {darkMode ? '☀️' : '🌙'}
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-6">
        {/* General Settings */}
        <Card className={`mb-8 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>General Settings</CardTitle>
            <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Configure customer fields and categories
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div>
                <Label className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Customer Fields:</Label>
                <div className={`mt-2 p-4 border rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Configure customer fields for data collection and management
                  </p>
                  <Button variant="outline" className="mt-2" size="sm">
                    <Settings className="h-4 w-4 mr-2" />
                    Configure Fields
                  </Button>
                </div>
              </div>

              <div>
                <Label className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Customer Categories:</Label>
                <div className={`mt-2 p-4 border rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Manage customer categories for better organization
                  </p>
                  <Button variant="outline" className="mt-2" size="sm">
                    <Users className="h-4 w-4 mr-2" />
                    Manage Categories
                  </Button>
                </div>
              </div>

              <div>
                <Label className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Customer Status:</Label>
                <div className={`mt-2 p-4 border rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Configure customer status options and workflows
                  </p>
                  <Buttonvariant="outline" className="mt-2" size="sm" onClick={handleTargetclassNameh4w4mr2ManageStatus}>
                    <Target className="h-4 w-4 mr-2" />
                    Manage Status
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* VIP Settings */}
        <Card className={`mb-8 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>VIP Settings</CardTitle>
            <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Configure VIP tiers and benefits
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div>
                <Label className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>VIP Tiers:</Label>
                <div className={`mt-2 p-4 border rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Configure VIP tiers (Platinum, Gold, Silver) and their criteria
                  </p>
                  <Button variant="outline" className="mt-2" size="sm">
                    <Award className="h-4 w-4 mr-2" />
                    Configure Tiers
                  </Button>
                </div>
              </div>

              <div>
                <Label className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>VIP Benefits:</Label>
                <div className={`mt-2 p-4 border rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Manage VIP benefits and special privileges
                  </p>
                  <Button variant="outline" className="mt-2" size="sm">
                    <Award className="h-4 w-4 mr-2" />
                    Manage Benefits
                  </Button>
                </div>
              </div>

              <div>
                <Label className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>VIP Rules:</Label>
                <div className={`mt-2 p-4 border rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Configure VIP qualification rules and criteria
                  </p>
                  <Button variant="outline" className="mt-2" size="sm">
                    <Settings className="h-4 w-4 mr-2" />
                    Configure Rules
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Segment Settings */}
        <Card className={`mb-8 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Segment Settings</CardTitle>
            <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Configure automated segmentation
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div>
                <Label className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Auto Segmentation:</Label>
                <div className="mt-2 space-y-4">
                  <div className="flex items-center space-x-3">
                    <input
                      type="checkbox"
                      checked={autoSegmentation.enable}
                      onChange={(e) => handleAutoSegmentationChange('enable', e.target.checked)}
                      className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                    />
                    <span className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Enable auto segmentation</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <input
                      type="checkbox"
                      checked={autoSegmentation.updateAutomatically}
                      onChange={(e) => handleAutoSegmentationChange('updateAutomatically', e.target.checked)}
                      className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                    />
                    <span className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Update segments automatically</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <input
                      type="checkbox"
                      checked={autoSegmentation.notifyOnChanges}
                      onChange={(e) => handleAutoSegmentationChange('notifyOnChanges', e.target.checked)}
                      className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                    />
                    <span className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Notify on changes</span>
                  </div>
                </div>
              </div>

              <div>
                <Label className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Segment Rules:</Label>
                <div className={`mt-2 p-4 border rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Configure segment rules and criteria for automated customer segmentation
                  </p>
                  <Button variant="outline" className="mt-2" size="sm">
                    <BarChart3 className="h-4 w-4 mr-2" />
                    Configure Rules
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Save Settings */}
        <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardContent className="pt-6">
            <div className="flex items-center justify-center">
              <Button
                onClick={handleSave}
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3"
                size="lg"
              >
                <Save className="h-4 w-4 mr-2" />
                SAVE SETTINGS
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* VIP Settings */}
        <Card className={`mb-8 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>VIP Settings</CardTitle>
            <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Configure VIP tiers and benefits
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div>
                <Label className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>VIP Tiers:</Label>
                <div className={`mt-2 p-4 border rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Configure VIP tiers (Platinum, Gold, Silver) and their criteria
                  </p>
                  'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { 
  Settings,
  Users,
  Award,
  BarChart3,
  ArrowLeft,
  RefreshCw,
  Save,
  Plus,
  Edit,
  Trash2,
  CheckCircle,
  XCircle,
  AlertCircle,
  Target,
  Filter
} from 'lucide-react'

export default function CustomerSettings() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [autoSegmentation, setAutoSegmentation] = useState({
    enable: true,
    updateAutomatically: true,
    notifyOnChanges: true
  })

  useEffect(() => {
    setMounted(true)
  }, [])

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
  }

  const handleAutoSegmentationChange = (field: string, value: boolean) => {
    setAutoSegmentation(prev => ({ ...prev, [field]: value }))
  }

  const handleSave = () => {
    console.log('Saving settings:', autoSegmentation)
    alert('Settings saved!')
  }

  
  const handleAwardclassNameh4w4mr2ConfigureTiers = () => {
    console.log('<Award className="h-4 w-4 mr-2" />
                    Configure Tiers clicked');
    // TODO: Implement <Award className="h-4 w-4 mr-2" />
                    Configure Tiers functionality
  };
return (
    <div className={`min-h-screen ${darkMode ? 'dark bg-gray-900' : 'bg-white'}`}>
      {/* Header */}
      <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border-b sticky top-0 z-40`}>
        <div className="px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button
              variant="outline"
              onClick={() => router.back()}
              className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
            <div>
              <h1 className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                ⚙️ Customer Settings
              </h1>
              <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Complete customer configuration and customization
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Button
              variant="outline"
              size="sm"
              onClick={toggleDarkMode}
              className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}
            >
              {darkMode ? '☀️' : '🌙'}
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-6">
        {/* General Settings */}
        <Card className={`mb-8 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>General Settings</CardTitle>
            <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Configure customer fields and categories
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div>
                <Label className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Customer Fields:</Label>
                <div className={`mt-2 p-4 border rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Configure customer fields for data collection and management
                  </p>
                  <Button variant="outline" className="mt-2" size="sm">
                    <Settings className="h-4 w-4 mr-2" />
                    Configure Fields
                  </Button>
                </div>
              </div>

              <div>
                <Label className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Customer Categories:</Label>
                <div className={`mt-2 p-4 border rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Manage customer categories for better organization
                  </p>
                  <Button variant="outline" className="mt-2" size="sm">
                    <Users className="h-4 w-4 mr-2" />
                    Manage Categories
                  </Button>
                </div>
              </div>

              <div>
                <Label className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Customer Status:</Label>
                <div className={`mt-2 p-4 border rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Configure customer status options and workflows
                  </p>
                  <Button variant="outline" className="mt-2" size="sm">
                    <Target className="h-4 w-4 mr-2" />
                    Manage Status
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* VIP Settings */}
        <Card className={`mb-8 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>VIP Settings</CardTitle>
            <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Configure VIP tiers and benefits
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div>
                <Label className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>VIP Tiers:</Label>
                <div className={`mt-2 p-4 border rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Configure VIP tiers (Platinum, Gold, Silver) and their criteria
                  </p>
                  <Buttonvariant="outline" className="mt-2" size="sm" onClick={handleAwardclassNameh4w4mr2ConfigureTiers}>
                    <Award className="h-4 w-4 mr-2" />
                    Configure Tiers
                  </Button>
                </div>
              </div>

              <div>
                <Label className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>VIP Benefits:</Label>
                <div className={`mt-2 p-4 border rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Manage VIP benefits and special privileges
                  </p>
                  <Button variant="outline" className="mt-2" size="sm">
                    <Award className="h-4 w-4 mr-2" />
                    Manage Benefits
                  </Button>
                </div>
              </div>

              <div>
                <Label className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>VIP Rules:</Label>
                <div className={`mt-2 p-4 border rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Configure VIP qualification rules and criteria
                  </p>
                  <Button variant="outline" className="mt-2" size="sm">
                    <Settings className="h-4 w-4 mr-2" />
                    Configure Rules
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Segment Settings */}
        <Card className={`mb-8 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Segment Settings</CardTitle>
            <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Configure automated segmentation
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div>
                <Label className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Auto Segmentation:</Label>
                <div className="mt-2 space-y-4">
                  <div className="flex items-center space-x-3">
                    <input
                      type="checkbox"
                      checked={autoSegmentation.enable}
                      onChange={(e) => handleAutoSegmentationChange('enable', e.target.checked)}
                      className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                    />
                    <span className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Enable auto segmentation</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <input
                      type="checkbox"
                      checked={autoSegmentation.updateAutomatically}
                      onChange={(e) => handleAutoSegmentationChange('updateAutomatically', e.target.checked)}
                      className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                    />
                    <span className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Update segments automatically</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <input
                      type="checkbox"
                      checked={autoSegmentation.notifyOnChanges}
                      onChange={(e) => handleAutoSegmentationChange('notifyOnChanges', e.target.checked)}
                      className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                    />
                    <span className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Notify on changes</span>
                  </div>
                </div>
              </div>

              <div>
                <Label className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Segment Rules:</Label>
                <div className={`mt-2 p-4 border rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Configure segment rules and criteria for automated customer segmentation
                  </p>
                  <Button variant="outline" className="mt-2" size="sm">
                    <BarChart3 className="h-4 w-4 mr-2" />
                    Configure Rules
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Save Settings */}
        <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardContent className="pt-6">
            <div className="flex items-center justify-center">
              <Button
                onClick={handleSave}
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3"
                size="lg"
              >
                <Save className="h-4 w-4 mr-2" />
                SAVE SETTINGS
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
                </div>
              </div>

              <div>
                <Label className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>VIP Benefits:</Label>
                <div className={`mt-2 p-4 border rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Manage VIP benefits and special privileges
                  </p>
                  'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { 
  Settings,
  Users,
  Award,
  BarChart3,
  ArrowLeft,
  RefreshCw,
  Save,
  Plus,
  Edit,
  Trash2,
  CheckCircle,
  XCircle,
  AlertCircle,
  Target,
  Filter
} from 'lucide-react'

export default function CustomerSettings() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [autoSegmentation, setAutoSegmentation] = useState({
    enable: true,
    updateAutomatically: true,
    notifyOnChanges: true
  })

  useEffect(() => {
    setMounted(true)
  }, [])

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
  }

  const handleAutoSegmentationChange = (field: string, value: boolean) => {
    setAutoSegmentation(prev => ({ ...prev, [field]: value }))
  }

  const handleSave = () => {
    console.log('Saving settings:', autoSegmentation)
    alert('Settings saved!')
  }

  
  const handleAwardclassNameh4w4mr2ManageBenefits = () => {
    console.log('<Award className="h-4 w-4 mr-2" />
                    Manage Benefits clicked');
    // TODO: Implement <Award className="h-4 w-4 mr-2" />
                    Manage Benefits functionality
  };
return (
    <div className={`min-h-screen ${darkMode ? 'dark bg-gray-900' : 'bg-white'}`}>
      {/* Header */}
      <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border-b sticky top-0 z-40`}>
        <div className="px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button
              variant="outline"
              onClick={() => router.back()}
              className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
            <div>
              <h1 className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                ⚙️ Customer Settings
              </h1>
              <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Complete customer configuration and customization
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Button
              variant="outline"
              size="sm"
              onClick={toggleDarkMode}
              className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}
            >
              {darkMode ? '☀️' : '🌙'}
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-6">
        {/* General Settings */}
        <Card className={`mb-8 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>General Settings</CardTitle>
            <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Configure customer fields and categories
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div>
                <Label className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Customer Fields:</Label>
                <div className={`mt-2 p-4 border rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Configure customer fields for data collection and management
                  </p>
                  <Button variant="outline" className="mt-2" size="sm">
                    <Settings className="h-4 w-4 mr-2" />
                    Configure Fields
                  </Button>
                </div>
              </div>

              <div>
                <Label className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Customer Categories:</Label>
                <div className={`mt-2 p-4 border rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Manage customer categories for better organization
                  </p>
                  <Button variant="outline" className="mt-2" size="sm">
                    <Users className="h-4 w-4 mr-2" />
                    Manage Categories
                  </Button>
                </div>
              </div>

              <div>
                <Label className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Customer Status:</Label>
                <div className={`mt-2 p-4 border rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Configure customer status options and workflows
                  </p>
                  <Button variant="outline" className="mt-2" size="sm">
                    <Target className="h-4 w-4 mr-2" />
                    Manage Status
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* VIP Settings */}
        <Card className={`mb-8 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>VIP Settings</CardTitle>
            <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Configure VIP tiers and benefits
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div>
                <Label className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>VIP Tiers:</Label>
                <div className={`mt-2 p-4 border rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Configure VIP tiers (Platinum, Gold, Silver) and their criteria
                  </p>
                  <Button variant="outline" className="mt-2" size="sm">
                    <Award className="h-4 w-4 mr-2" />
                    Configure Tiers
                  </Button>
                </div>
              </div>

              <div>
                <Label className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>VIP Benefits:</Label>
                <div className={`mt-2 p-4 border rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Manage VIP benefits and special privileges
                  </p>
                  <Buttonvariant="outline" className="mt-2" size="sm" onClick={handleAwardclassNameh4w4mr2ManageBenefits}>
                    <Award className="h-4 w-4 mr-2" />
                    Manage Benefits
                  </Button>
                </div>
              </div>

              <div>
                <Label className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>VIP Rules:</Label>
                <div className={`mt-2 p-4 border rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Configure VIP qualification rules and criteria
                  </p>
                  <Button variant="outline" className="mt-2" size="sm">
                    <Settings className="h-4 w-4 mr-2" />
                    Configure Rules
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Segment Settings */}
        <Card className={`mb-8 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Segment Settings</CardTitle>
            <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Configure automated segmentation
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div>
                <Label className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Auto Segmentation:</Label>
                <div className="mt-2 space-y-4">
                  <div className="flex items-center space-x-3">
                    <input
                      type="checkbox"
                      checked={autoSegmentation.enable}
                      onChange={(e) => handleAutoSegmentationChange('enable', e.target.checked)}
                      className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                    />
                    <span className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Enable auto segmentation</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <input
                      type="checkbox"
                      checked={autoSegmentation.updateAutomatically}
                      onChange={(e) => handleAutoSegmentationChange('updateAutomatically', e.target.checked)}
                      className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                    />
                    <span className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Update segments automatically</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <input
                      type="checkbox"
                      checked={autoSegmentation.notifyOnChanges}
                      onChange={(e) => handleAutoSegmentationChange('notifyOnChanges', e.target.checked)}
                      className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                    />
                    <span className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Notify on changes</span>
                  </div>
                </div>
              </div>

              <div>
                <Label className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Segment Rules:</Label>
                <div className={`mt-2 p-4 border rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Configure segment rules and criteria for automated customer segmentation
                  </p>
                  <Button variant="outline" className="mt-2" size="sm">
                    <BarChart3 className="h-4 w-4 mr-2" />
                    Configure Rules
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Save Settings */}
        <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardContent className="pt-6">
            <div className="flex items-center justify-center">
              <Button
                onClick={handleSave}
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3"
                size="lg"
              >
                <Save className="h-4 w-4 mr-2" />
                SAVE SETTINGS
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
                </div>
              </div>

              <div>
                <Label className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>VIP Rules:</Label>
                <div className={`mt-2 p-4 border rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Configure VIP qualification rules and criteria
                  </p>
                  'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { 
  Settings,
  Users,
  Award,
  BarChart3,
  ArrowLeft,
  RefreshCw,
  Save,
  Plus,
  Edit,
  Trash2,
  CheckCircle,
  XCircle,
  AlertCircle,
  Target,
  Filter
} from 'lucide-react'

export default function CustomerSettings() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [autoSegmentation, setAutoSegmentation] = useState({
    enable: true,
    updateAutomatically: true,
    notifyOnChanges: true
  })

  useEffect(() => {
    setMounted(true)
  }, [])

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
  }

  const handleAutoSegmentationChange = (field: string, value: boolean) => {
    setAutoSegmentation(prev => ({ ...prev, [field]: value }))
  }

  const handleSave = () => {
    console.log('Saving settings:', autoSegmentation)
    alert('Settings saved!')
  }

  
  const handleSettingsclassNameh4w4mr2ConfigureRules = () => {
    console.log('<Settings className="h-4 w-4 mr-2" />
                    Configure Rules clicked');
    // TODO: Implement <Settings className="h-4 w-4 mr-2" />
                    Configure Rules functionality
  };
return (
    <div className={`min-h-screen ${darkMode ? 'dark bg-gray-900' : 'bg-white'}`}>
      {/* Header */}
      <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border-b sticky top-0 z-40`}>
        <div className="px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button
              variant="outline"
              onClick={() => router.back()}
              className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
            <div>
              <h1 className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                ⚙️ Customer Settings
              </h1>
              <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Complete customer configuration and customization
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Button
              variant="outline"
              size="sm"
              onClick={toggleDarkMode}
              className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}
            >
              {darkMode ? '☀️' : '🌙'}
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-6">
        {/* General Settings */}
        <Card className={`mb-8 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>General Settings</CardTitle>
            <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Configure customer fields and categories
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div>
                <Label className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Customer Fields:</Label>
                <div className={`mt-2 p-4 border rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Configure customer fields for data collection and management
                  </p>
                  <Button variant="outline" className="mt-2" size="sm">
                    <Settings className="h-4 w-4 mr-2" />
                    Configure Fields
                  </Button>
                </div>
              </div>

              <div>
                <Label className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Customer Categories:</Label>
                <div className={`mt-2 p-4 border rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Manage customer categories for better organization
                  </p>
                  <Button variant="outline" className="mt-2" size="sm">
                    <Users className="h-4 w-4 mr-2" />
                    Manage Categories
                  </Button>
                </div>
              </div>

              <div>
                <Label className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Customer Status:</Label>
                <div className={`mt-2 p-4 border rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Configure customer status options and workflows
                  </p>
                  <Button variant="outline" className="mt-2" size="sm">
                    <Target className="h-4 w-4 mr-2" />
                    Manage Status
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* VIP Settings */}
        <Card className={`mb-8 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>VIP Settings</CardTitle>
            <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Configure VIP tiers and benefits
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div>
                <Label className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>VIP Tiers:</Label>
                <div className={`mt-2 p-4 border rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Configure VIP tiers (Platinum, Gold, Silver) and their criteria
                  </p>
                  <Button variant="outline" className="mt-2" size="sm">
                    <Award className="h-4 w-4 mr-2" />
                    Configure Tiers
                  </Button>
                </div>
              </div>

              <div>
                <Label className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>VIP Benefits:</Label>
                <div className={`mt-2 p-4 border rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Manage VIP benefits and special privileges
                  </p>
                  <Button variant="outline" className="mt-2" size="sm">
                    <Award className="h-4 w-4 mr-2" />
                    Manage Benefits
                  </Button>
                </div>
              </div>

              <div>
                <Label className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>VIP Rules:</Label>
                <div className={`mt-2 p-4 border rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Configure VIP qualification rules and criteria
                  </p>
                  <Buttonvariant="outline" className="mt-2" size="sm" onClick={handleSettingsclassNameh4w4mr2ConfigureRules}>
                    <Settings className="h-4 w-4 mr-2" />
                    Configure Rules
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Segment Settings */}
        <Card className={`mb-8 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Segment Settings</CardTitle>
            <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Configure automated segmentation
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div>
                <Label className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Auto Segmentation:</Label>
                <div className="mt-2 space-y-4">
                  <div className="flex items-center space-x-3">
                    <input
                      type="checkbox"
                      checked={autoSegmentation.enable}
                      onChange={(e) => handleAutoSegmentationChange('enable', e.target.checked)}
                      className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                    />
                    <span className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Enable auto segmentation</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <input
                      type="checkbox"
                      checked={autoSegmentation.updateAutomatically}
                      onChange={(e) => handleAutoSegmentationChange('updateAutomatically', e.target.checked)}
                      className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                    />
                    <span className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Update segments automatically</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <input
                      type="checkbox"
                      checked={autoSegmentation.notifyOnChanges}
                      onChange={(e) => handleAutoSegmentationChange('notifyOnChanges', e.target.checked)}
                      className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                    />
                    <span className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Notify on changes</span>
                  </div>
                </div>
              </div>

              <div>
                <Label className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Segment Rules:</Label>
                <div className={`mt-2 p-4 border rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Configure segment rules and criteria for automated customer segmentation
                  </p>
                  <Button variant="outline" className="mt-2" size="sm">
                    <BarChart3 className="h-4 w-4 mr-2" />
                    Configure Rules
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Save Settings */}
        <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardContent className="pt-6">
            <div className="flex items-center justify-center">
              <Button
                onClick={handleSave}
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3"
                size="lg"
              >
                <Save className="h-4 w-4 mr-2" />
                SAVE SETTINGS
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Segment Settings */}
        <Card className={`mb-8 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Segment Settings</CardTitle>
            <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Configure automated segmentation
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div>
                <Label className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Auto Segmentation:</Label>
                <div className="mt-2 space-y-4">
                  <div className="flex items-center space-x-3">
                    <input
                      type="checkbox"
                      checked={autoSegmentation.enable}
                      onChange={(e) => handleAutoSegmentationChange('enable', e.target.checked)}
                      className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                    />
                    <span className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Enable auto segmentation</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <input
                      type="checkbox"
                      checked={autoSegmentation.updateAutomatically}
                      onChange={(e) => handleAutoSegmentationChange('updateAutomatically', e.target.checked)}
                      className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                    />
                    <span className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Update segments automatically</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <input
                      type="checkbox"
                      checked={autoSegmentation.notifyOnChanges}
                      onChange={(e) => handleAutoSegmentationChange('notifyOnChanges', e.target.checked)}
                      className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                    />
                    <span className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Notify on changes</span>
                  </div>
                </div>
              </div>

              <div>
                <Label className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Segment Rules:</Label>
                <div className={`mt-2 p-4 border rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Configure segment rules and criteria for automated customer segmentation
                  </p>
                  'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { 
  Settings,
  Users,
  Award,
  BarChart3,
  ArrowLeft,
  RefreshCw,
  Save,
  Plus,
  Edit,
  Trash2,
  CheckCircle,
  XCircle,
  AlertCircle,
  Target,
  Filter
} from 'lucide-react'

export default function CustomerSettings() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [autoSegmentation, setAutoSegmentation] = useState({
    enable: true,
    updateAutomatically: true,
    notifyOnChanges: true
  })

  useEffect(() => {
    setMounted(true)
  }, [])

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
  }

  const handleAutoSegmentationChange = (field: string, value: boolean) => {
    setAutoSegmentation(prev => ({ ...prev, [field]: value }))
  }

  const handleSave = () => {
    console.log('Saving settings:', autoSegmentation)
    alert('Settings saved!')
  }

  
  const handleBarChart3classNameh4w4mr2ConfigureRules = () => {
    console.log('<BarChart3 className="h-4 w-4 mr-2" />
                    Configure Rules clicked');
    // TODO: Implement <BarChart3 className="h-4 w-4 mr-2" />
                    Configure Rules functionality
  };
return (
    <div className={`min-h-screen ${darkMode ? 'dark bg-gray-900' : 'bg-white'}`}>
      {/* Header */}
      <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border-b sticky top-0 z-40`}>
        <div className="px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button
              variant="outline"
              onClick={() => router.back()}
              className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
            <div>
              <h1 className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                ⚙️ Customer Settings
              </h1>
              <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Complete customer configuration and customization
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Button
              variant="outline"
              size="sm"
              onClick={toggleDarkMode}
              className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}
            >
              {darkMode ? '☀️' : '🌙'}
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-6">
        {/* General Settings */}
        <Card className={`mb-8 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>General Settings</CardTitle>
            <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Configure customer fields and categories
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div>
                <Label className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Customer Fields:</Label>
                <div className={`mt-2 p-4 border rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Configure customer fields for data collection and management
                  </p>
                  <Button variant="outline" className="mt-2" size="sm">
                    <Settings className="h-4 w-4 mr-2" />
                    Configure Fields
                  </Button>
                </div>
              </div>

              <div>
                <Label className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Customer Categories:</Label>
                <div className={`mt-2 p-4 border rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Manage customer categories for better organization
                  </p>
                  <Button variant="outline" className="mt-2" size="sm">
                    <Users className="h-4 w-4 mr-2" />
                    Manage Categories
                  </Button>
                </div>
              </div>

              <div>
                <Label className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Customer Status:</Label>
                <div className={`mt-2 p-4 border rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Configure customer status options and workflows
                  </p>
                  <Button variant="outline" className="mt-2" size="sm">
                    <Target className="h-4 w-4 mr-2" />
                    Manage Status
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* VIP Settings */}
        <Card className={`mb-8 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>VIP Settings</CardTitle>
            <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Configure VIP tiers and benefits
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div>
                <Label className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>VIP Tiers:</Label>
                <div className={`mt-2 p-4 border rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Configure VIP tiers (Platinum, Gold, Silver) and their criteria
                  </p>
                  <Button variant="outline" className="mt-2" size="sm">
                    <Award className="h-4 w-4 mr-2" />
                    Configure Tiers
                  </Button>
                </div>
              </div>

              <div>
                <Label className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>VIP Benefits:</Label>
                <div className={`mt-2 p-4 border rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Manage VIP benefits and special privileges
                  </p>
                  <Button variant="outline" className="mt-2" size="sm">
                    <Award className="h-4 w-4 mr-2" />
                    Manage Benefits
                  </Button>
                </div>
              </div>

              <div>
                <Label className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>VIP Rules:</Label>
                <div className={`mt-2 p-4 border rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Configure VIP qualification rules and criteria
                  </p>
                  <Button variant="outline" className="mt-2" size="sm">
                    <Settings className="h-4 w-4 mr-2" />
                    Configure Rules
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Segment Settings */}
        <Card className={`mb-8 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Segment Settings</CardTitle>
            <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Configure automated segmentation
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div>
                <Label className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Auto Segmentation:</Label>
                <div className="mt-2 space-y-4">
                  <div className="flex items-center space-x-3">
                    <input
                      type="checkbox"
                      checked={autoSegmentation.enable}
                      onChange={(e) => handleAutoSegmentationChange('enable', e.target.checked)}
                      className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                    />
                    <span className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Enable auto segmentation</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <input
                      type="checkbox"
                      checked={autoSegmentation.updateAutomatically}
                      onChange={(e) => handleAutoSegmentationChange('updateAutomatically', e.target.checked)}
                      className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                    />
                    <span className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Update segments automatically</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <input
                      type="checkbox"
                      checked={autoSegmentation.notifyOnChanges}
                      onChange={(e) => handleAutoSegmentationChange('notifyOnChanges', e.target.checked)}
                      className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                    />
                    <span className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Notify on changes</span>
                  </div>
                </div>
              </div>

              <div>
                <Label className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Segment Rules:</Label>
                <div className={`mt-2 p-4 border rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Configure segment rules and criteria for automated customer segmentation
                  </p>
                  <Buttonvariant="outline" className="mt-2" size="sm" onClick={handleBarChart3classNameh4w4mr2ConfigureRules}>
                    <BarChart3 className="h-4 w-4 mr-2" />
                    Configure Rules
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Save Settings */}
        <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardContent className="pt-6">
            <div className="flex items-center justify-center">
              <Button
                onClick={handleSave}
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3"
                size="lg"
              >
                <Save className="h-4 w-4 mr-2" />
                SAVE SETTINGS
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Save Settings */}
        <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardContent className="pt-6">
            <div className="flex items-center justify-center">
              <Button
                onClick={handleSave}
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3"
                size="lg"
              >
                <Save className="h-4 w-4 mr-2" />
                SAVE SETTINGS
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
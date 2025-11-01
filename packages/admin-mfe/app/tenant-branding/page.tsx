'use client'

import { useState } from 'react'
import { TENANT_CUSTOMIZATION_RULES } from '@/config/tenant-theme-rules'
import { GLOBAL_ETELIOS_THEME } from '@/config/global-theme'
import { Upload, Settings, Lock, Settings as SettingsIcon, Upload as UploadIcon, Lock as LockIcon } from 'lucide-react'


export default function TenantBrandingPage() {
  const [tenantConfig, setTenantConfig] = useState({
    companyName: '',
    primaryColor: '#8B5CF6',
    secondaryColor: '#EC4899',
    accentColor: '#0F172A',
    dashboardLogo: null as string | null,
    tagline: ''
  })

  const handleSave = () => {
    // Save tenant branding to backend
    console.log('Saving tenant branding:', tenantConfig)
    alert('Dashboard branding saved! (Login page remains Etelios branded)')
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Tenant Branding Settings
          </h1>
          <p className="text-gray-200">
            Customize your dashboard and internal pages. 
            <span className="font-semibold text-purple-400"> Note: Login page always displays Etelios branding.</span>
          </p>
        </div>

        {/* Important Notice */}
        <div className="bg-purple-50 border-l-4 border-purple-600 p-6 mb-6">
          <div className="flex items-start">
            <div className="flex-shrink-0">
              <svg className="h-6 w-6 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div className="ml-3">
              <h3 className="text-lg font-semibold text-purple-900 mb-2">
                🔒 Login Page is Locked
              </h3>
              <p className="text-purple-800 mb-2">
                The following pages <strong>ALWAYS use Etelios branding</strong> and cannot be customized:
              </p>
              <ul className="list-disc list-inside text-purple-800 space-y-1">
                {(GLOBAL_ETELIOS_THEME.protectedPages || []).map(page => (
                  <li key={page}>{page}</li>
                ))}
              </ul>
              <p className="mt-3 text-purple-800 font-medium">
                ✅ You CAN customize: Dashboard, Analytics, Reports, and all internal pages
              </p>
            </div>
          </div>
        </div>

        {/* Customization Form */}
        <div className="bg-white rounded-lg shadow-md p-6 space-y-6">
          <h2 className="text-2xl font-bold text-gray-900 border-b pb-3">
            Dashboard Branding (After Login)
          </h2>

          {/* Company Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Company Name *
            </label>
            <input
              type="text"
              value={tenantConfig.companyName}
              onChange={(e) => setTenantConfig({...tenantConfig, companyName: e.target.value})}
              placeholder="Your Company Name"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
            <p className="text-sm text-gray-300 mt-1">
              This will appear in your dashboard header and sidebar
            </p>
          </div>

          {/* Tagline */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Company Tagline
            </label>
            <input
              type="text"
              value={tenantConfig.tagline}
              onChange={(e) => setTenantConfig({...tenantConfig, tagline: e.target.value})}
              placeholder="Your company tagline or slogan"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>

          {/* Primary Color */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Primary Brand Color
            </label>
            <div className="flex items-center space-x-4">
              <input
                type="color"
                value={tenantConfig.primaryColor}
                onChange={(e) => setTenantConfig({...tenantConfig, primaryColor: e.target.value})}
                className="h-12 w-20 rounded border border-gray-300 cursor-pointer"
              />
              <input
                type="text"
                value={tenantConfig.primaryColor}
                onChange={(e) => setTenantConfig({...tenantConfig, primaryColor: e.target.value})}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg"
              />
            </div>
            <p className="text-sm text-gray-300 mt-1">
              Used for buttons, links, and highlights in your dashboard
            </p>
          </div>

          {/* Secondary Color */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Secondary Color
            </label>
            <div className="flex items-center space-x-4">
              <input
                type="color"
                value={tenantConfig.secondaryColor}
                onChange={(e) => setTenantConfig({...tenantConfig, secondaryColor: e.target.value})}
                className="h-12 w-20 rounded border border-gray-300 cursor-pointer"
              />
              <input
                type="text"
                value={tenantConfig.secondaryColor}
                onChange={(e) => setTenantConfig({...tenantConfig, secondaryColor: e.target.value})}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg"
              />
            </div>
          </div>

          {/* Accent Color */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Accent Color
            </label>
            <div className="flex items-center space-x-4">
              <input
                type="color"
                value={tenantConfig.accentColor}
                onChange={(e) => setTenantConfig({...tenantConfig, accentColor: e.target.value})}
                className="h-12 w-20 rounded border border-gray-300 cursor-pointer"
              />
              <input
                type="text"
                value={tenantConfig.accentColor}
                onChange={(e) => setTenantConfig({...tenantConfig, accentColor: e.target.value})}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg"
              />
            </div>
          </div>

          {/* Dashboard Logo */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Dashboard Logo
            </label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
              <svg className="mx-auto h-12 w-12 text-gray-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <p className="mt-2 text-sm text-gray-200">
                Upload your company logo (PNG, JPG, SVG)
              </p>
              <p className="text-xs text-gray-300 mt-1">
                This logo will appear in your dashboard sidebar
              </p>
              <button className="mt-4 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700">
                Upload Logo
              </button>
            </div>
            <p className="text-sm text-yellow-600 mt-2 font-medium">
              ⚠️ Note: Login page will always show Etelios logo
            </p>
          </div>

          {/* Preview */}
          <div className="border-t pt-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Preview</h3>
            <div className="bg-gray-50 rounded-lg p-6 space-y-4">
              <div 
                className="p-4 rounded-lg text-white font-semibold"
                style={{ backgroundColor: tenantConfig.primaryColor }}
              >
                Primary Color Button
              </div>
              <div 
                className="p-4 rounded-lg text-white font-semibold"
                style={{ backgroundColor: tenantConfig.secondaryColor }}
              >
                Secondary Color Button
              </div>
              <div 
                className="p-4 rounded-lg text-white font-semibold"
                style={{ backgroundColor: tenantConfig.accentColor }}
              >
                Accent Color Element
              </div>
            </div>
          </div>

          {/* Save Button */}
          <div className="flex justify-between items-center pt-6 border-t">
            <button
              className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
            >
              Reset to Default
            </button>
            <button
              onClick={handleSave}
              className="px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-lg hover:from-purple-700 hover:to-pink-700 shadow-lg"
            >
              Save Dashboard Branding
            </button>
          </div>
        </div>

        {/* What You Can/Cannot Customize */}
        <div className="grid md:grid-cols-2 gap-6 mt-6">
          {/* Can Customize */}
          <div className="bg-green-50 border border-green-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-green-900 mb-3 flex items-center">
              <svg className="w-6 h-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              You CAN Customize
            </h3>
            <ul className="space-y-2 text-green-800">
              <li>✅ Dashboard colors</li>
              <li>✅ Company name (in dashboard)</li>
              <li>✅ Dashboard logo</li>
              <li>✅ Internal page themes</li>
              <li>✅ Report branding</li>
              <li>✅ Company tagline</li>
            </ul>
          </div>

          {/* Cannot Customize */}
          <div className="bg-red-50 border border-red-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-red-900 mb-3 flex items-center">
              <svg className="w-6 h-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
              You CANNOT Customize
            </h3>
            <ul className="space-y-2 text-red-800">
              <li>❌ Login page theme</li>
              <li>❌ Login page logo</li>
              <li>❌ Authentication pages</li>
              <li>❌ Public page branding</li>
              <li>❌ Etelios branding on login</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}



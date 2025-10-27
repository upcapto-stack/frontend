'use client'

import React, { useState } from 'react'
import { 
  Settings, 
  DollarSign, 
  Calculator,
  Save,
  Plus,
  Edit,
  Trash2,
  Eye,
  AlertTriangle,
  CheckCircle,
  Building2,
  FileText
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export default function FinancialSettings() {
  const [activeTab, setActiveTab] = useState('currency')
  const [settings, setSettings] = useState({
    currency: {
      defaultCurrency: 'INR',
      currencySymbol: '₹',
      decimalPlaces: 2
    },
    tax: {
      defaultTaxRate: 18,
      taxCalculationMethod: 'inclusive',
      taxCategories: ['GST', 'Income Tax', 'TDS', 'Professional Tax']
    },
    accounts: {
      chartOfAccounts: true,
      accountCategories: ['Assets', 'Liabilities', 'Equity', 'Revenue', 'Expenses']
    }
  })

  const tabs = [
    { id: 'currency', label: 'Currency Settings', icon: DollarSign },
    { id: 'tax', label: 'Tax Settings', icon: Calculator },
    { id: 'accounts', label: 'Account Settings', icon: Building2 }
  ]

  const currencies = [
    { code: 'INR', name: 'Indian Rupee', symbol: '₹' },
    { code: 'USD', name: 'US Dollar', symbol: '$' },
    { code: 'EUR', name: 'Euro', symbol: '€' },
    { code: 'GBP', name: 'British Pound', symbol: '£' },
    { code: 'JPY', name: 'Japanese Yen', symbol: '¥' }
  ]

  const taxMethods = [
    'Inclusive',
    'Exclusive',
    'Mixed'
  ]

  const accountCategories = [
    { name: 'Assets', description: 'Resources owned by the company', count: 15 },
    { name: 'Liabilities', description: 'Debts and obligations', count: 8 },
    { name: 'Equity', description: 'Owner\'s equity and capital', count: 5 },
    { name: 'Revenue', description: 'Income and sales accounts', count: 12 },
    { name: 'Expenses', description: 'Costs and expenditures', count: 25 }
  ]

  const handleSave = () => {
    console.log('Settings saved:', settings)
    // Save settings logic would go here
  }

  const renderCurrencySettings = () => (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Default Currency
        </label>
        <select
          value={settings.currency.defaultCurrency}
          onChange={(e) => setSettings({
            ...settings,
            currency: { ...settings.currency, defaultCurrency: e.target.value }
          })}
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
        >
          {currencies.map((currency) => (
            <option key={currency.code} value={currency.code}>
              {currency.name} ({currency.symbol})
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Currency Symbol
        </label>
        <input
          type="text"
          value={settings.currency.currencySymbol}
          onChange={(e) => setSettings({
            ...settings,
            currency: { ...settings.currency, currencySymbol: e.target.value }
          })}
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
          placeholder="Enter currency symbol"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Decimal Places
        </label>
        <input
          type="number"
          value={settings.currency.decimalPlaces}
          onChange={(e) => setSettings({
            ...settings,
            currency: { ...settings.currency, decimalPlaces: parseInt(e.target.value) }
          })}
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
          min="0"
          max="4"
        />
      </div>
    </div>
  )

  const renderTaxSettings = () => (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Default Tax Rate (%)
        </label>
        <input
          type="number"
          value={settings.tax.defaultTaxRate}
          onChange={(e) => setSettings({
            ...settings,
            tax: { ...settings.tax, defaultTaxRate: parseInt(e.target.value) }
          })}
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
          min="0"
          max="100"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Tax Calculation Method
        </label>
        <select
          value={settings.tax.taxCalculationMethod}
          onChange={(e) => setSettings({
            ...settings,
            tax: { ...settings.tax, taxCalculationMethod: e.target.value }
          })}
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
        >
          {taxMethods.map((method) => (
            <option key={method.toLowerCase()} value={method.toLowerCase()}>
              {method}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Tax Categories
        </label>
        <div className="space-y-2">
          {settings.tax.taxCategories.map((category, index) => (
            <div key={index} className="flex items-center gap-2">
              <input
                type="text"
                value={category}
                onChange={(e) => {
                  const newCategories = [...settings.tax.taxCategories]
                  newCategories[index] = e.target.value
                  setSettings({
                    ...settings,
                    tax: { ...settings.tax, taxCategories: newCategories }
                  })
                }}
                className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
              />
              <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700">
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          ))}
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => setSettings({
              ...settings,
              tax: { ...settings.tax, taxCategories: [...settings.tax.taxCategories, ''] }
            })}
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Category
          </Button>
        </div>
      </div>
    </div>
  )

  const renderAccountSettings = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Chart of Accounts</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">Manage your account structure</p>
        </div>
        <Button variant="outline">
          <FileText className="h-4 w-4 mr-2" />
          Manage
        </Button>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Account Categories</h3>
        <div className="space-y-3">
          {accountCategories.map((category, index) => (
            <div key={index} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <div>
                <div className="font-medium text-gray-900 dark:text-white">{category.name}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">{category.description}</div>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="secondary">{category.count} accounts</Badge>
                <Button variant="ghost" size="sm">
                  <Edit className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <Button variant="outline" className="w-full">
          <Plus className="h-4 w-4 mr-2" />
          Add New Category
        </Button>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                <Settings className="h-8 w-8 text-gray-600" />
                Financial Settings
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Configure currency, tax, and account settings
              </p>
            </div>
            <Button onClick={handleSave} className="bg-blue-600 hover:bg-blue-700 text-white">
              <Save className="h-4 w-4 mr-2" />
              Save Settings
            </Button>
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-8">
          <div className="border-b border-gray-200 dark:border-gray-700">
            <nav className="-mb-px flex space-x-8">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 py-2 px-1 border-b-2 font-medium text-sm ${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                      : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:border-gray-300 dark:hover:border-gray-600'
                  }`}
                >
                  <tab.icon className="h-4 w-4" />
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Tab Content */}
        <div className="mb-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                {tabs.find(tab => tab.id === activeTab)?.icon && (
                  React.createElement(tabs.find(tab => tab.id === activeTab)!.icon, { className: "h-5 w-5 text-gray-500" })
                )}
                {tabs.find(tab => tab.id === activeTab)?.label}
              </CardTitle>
              <CardDescription>
                Configure your financial system settings
              </CardDescription>
            </CardHeader>
            <CardContent>
              {activeTab === 'currency' && renderCurrencySettings()}
              {activeTab === 'tax' && renderTaxSettings()}
              {activeTab === 'accounts' && renderAccountSettings()}
            </CardContent>
          </Card>
        </div>

        {/* Save Button */}
        <div className="flex justify-end">
          <Button onClick={handleSave} className="bg-green-600 hover:bg-green-700 text-white">
            <CheckCircle className="h-4 w-4 mr-2" />
            Save All Settings
          </Button>
        </div>
      </div>
    </div>
  )
}

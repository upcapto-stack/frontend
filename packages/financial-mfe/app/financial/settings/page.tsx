'use client'

import React, { useState, useEffect } from 'react'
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
  FileText,
  Loader2,
  X
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'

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

const tabs = [
  { id: 'currency', label: 'Currency Settings', icon: DollarSign },
  { id: 'tax', label: 'Tax Settings', icon: Calculator },
  { id: 'accounts', label: 'Account Settings', icon: Building2 }
]

export default function FinancialSettings() {
  const [activeTab, setActiveTab] = useState('currency')
  const [isSaving, setIsSaving] = useState(false)
  const [showSuccessMessage, setShowSuccessMessage] = useState(false)
  const [showErrorMessage, setShowErrorMessage] = useState(false)
  const [message, setMessage] = useState('')
  
  // Tax category dialog states
  const [showTaxCategoryDialog, setShowTaxCategoryDialog] = useState(false)
  const [editingTaxCategory, setEditingTaxCategory] = useState<string | null>(null)
  const [taxCategoryInput, setTaxCategoryInput] = useState('')
  
  // Account category dialog states
  const [showAccountCategoryDialog, setShowAccountCategoryDialog] = useState(false)
  const [editingAccountCategory, setEditingAccountCategory] = useState<{name: string; description: string} | null>(null)
  const [accountCategoryInput, setAccountCategoryInput] = useState({ name: '', description: '' })
  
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
      accountCategories: [
        { name: 'Assets', description: 'Resources owned by the company', count: 15 },
        { name: 'Liabilities', description: 'Debts and obligations', count: 8 },
        { name: 'Equity', description: 'Owner\'s equity and capital', count: 5 },
        { name: 'Revenue', description: 'Income and sales accounts', count: 12 },
        { name: 'Expenses', description: 'Costs and expenditures', count: 25 }
      ]
    }
  })

  // Auto-update currency symbol when currency changes
  useEffect(() => {
    const selectedCurrency = currencies.find(c => c.code === settings.currency.defaultCurrency)
    if (selectedCurrency) {
      setSettings(prev => ({
        ...prev,
        currency: { ...prev.currency, currencySymbol: selectedCurrency.symbol }
      }))
    }
  }, [settings.currency.defaultCurrency])

  // Show success message temporarily
  useEffect(() => {
    if (showSuccessMessage) {
      const timer = setTimeout(() => {
        setShowSuccessMessage(false)
      }, 3000)
      return () => clearTimeout(timer)
    }
  }, [showSuccessMessage])

  // Show error message temporarily
  useEffect(() => {
    if (showErrorMessage) {
      const timer = setTimeout(() => {
        setShowErrorMessage(false)
      }, 3000)
      return () => clearTimeout(timer)
    }
  }, [showErrorMessage])

  const handleSave = async () => {
    setIsSaving(true)
    setShowErrorMessage(false)
    setShowSuccessMessage(false)
    
    try {
      // Validate inputs
      if (settings.currency.decimalPlaces < 0 || settings.currency.decimalPlaces > 4) {
        throw new Error('Decimal places must be between 0 and 4')
      }
      if (settings.tax.defaultTaxRate < 0 || settings.tax.defaultTaxRate > 100) {
        throw new Error('Tax rate must be between 0 and 100')
      }
      if (!settings.currency.currencySymbol.trim()) {
        throw new Error('Currency symbol is required')
      }

      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // In real app, you would do:
      // const response = await fetch('/api/financial/settings', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(settings)
      // })
      // if (!response.ok) throw new Error('Failed to save settings')
      
      console.log('Settings saved:', settings)
      setMessage('Settings saved successfully!')
      setShowSuccessMessage(true)
    } catch (error: any) {
      setMessage(error.message || 'Failed to save settings. Please try again.')
      setShowErrorMessage(true)
    } finally {
      setIsSaving(false)
    }
  }

  // Tax category handlers
  const handleAddTaxCategory = () => {
    setEditingTaxCategory(null)
    setTaxCategoryInput('')
    setShowTaxCategoryDialog(true)
  }

  const handleEditTaxCategory = (category: string) => {
    setEditingTaxCategory(category)
    setTaxCategoryInput(category)
    setShowTaxCategoryDialog(true)
  }

  const handleDeleteTaxCategory = (category: string) => {
    if (confirm(`Are you sure you want to delete "${category}"?`)) {
      setSettings(prev => ({
        ...prev,
        tax: {
          ...prev.tax,
          taxCategories: prev.tax.taxCategories.filter(c => c !== category)
        }
      }))
      setMessage(`Tax category "${category}" deleted successfully`)
      setShowSuccessMessage(true)
    }
  }

  const handleSaveTaxCategory = () => {
    if (!taxCategoryInput.trim()) {
      setMessage('Tax category name is required')
      setShowErrorMessage(true)
      return
    }

    if (editingTaxCategory) {
      // Update existing category
      setSettings(prev => ({
        ...prev,
        tax: {
          ...prev.tax,
          taxCategories: prev.tax.taxCategories.map(c => 
            c === editingTaxCategory ? taxCategoryInput.trim() : c
          )
        }
      }))
      setMessage('Tax category updated successfully')
    } else {
      // Add new category
      if (settings.tax.taxCategories.includes(taxCategoryInput.trim())) {
        setMessage('This tax category already exists')
        setShowErrorMessage(true)
        return
      }
      setSettings(prev => ({
        ...prev,
        tax: {
          ...prev.tax,
          taxCategories: [...prev.tax.taxCategories, taxCategoryInput.trim()]
        }
      }))
      setMessage('Tax category added successfully')
    }
    setShowTaxCategoryDialog(false)
    setTaxCategoryInput('')
    setEditingTaxCategory(null)
    setShowSuccessMessage(true)
  }

  // Account category handlers
  const handleAddAccountCategory = () => {
    setEditingAccountCategory(null)
    setAccountCategoryInput({ name: '', description: '' })
    setShowAccountCategoryDialog(true)
  }

  const handleEditAccountCategory = (category: {name: string; description: string}) => {
    setEditingAccountCategory(category)
    setAccountCategoryInput({ name: category.name, description: category.description })
    setShowAccountCategoryDialog(true)
  }

  const handleDeleteAccountCategory = (categoryName: string) => {
    if (confirm(`Are you sure you want to delete "${categoryName}"? This will remove all associated accounts.`)) {
      setSettings(prev => ({
        ...prev,
        accounts: {
          ...prev.accounts,
          accountCategories: prev.accounts.accountCategories.filter(c => c.name !== categoryName)
        }
      }))
      setMessage(`Account category "${categoryName}" deleted successfully`)
      setShowSuccessMessage(true)
    }
  }

  const handleSaveAccountCategory = () => {
    if (!accountCategoryInput.name.trim()) {
      setMessage('Account category name is required')
      setShowErrorMessage(true)
      return
    }

    if (editingAccountCategory) {
      // Update existing category
      setSettings(prev => ({
        ...prev,
        accounts: {
          ...prev.accounts,
          accountCategories: prev.accounts.accountCategories.map(c => 
            c.name === editingAccountCategory.name 
              ? { ...c, name: accountCategoryInput.name.trim(), description: accountCategoryInput.description.trim() }
              : c
          )
        }
      }))
      setMessage('Account category updated successfully')
    } else {
      // Add new category
      if (settings.accounts.accountCategories.some(c => c.name === accountCategoryInput.name.trim())) {
        setMessage('This account category already exists')
        setShowErrorMessage(true)
        return
      }
      setSettings(prev => ({
        ...prev,
        accounts: {
          ...prev.accounts,
          accountCategories: [
            ...prev.accounts.accountCategories,
            { 
              name: accountCategoryInput.name.trim(), 
              description: accountCategoryInput.description.trim(),
              count: 0
            }
          ]
        }
      }))
      setMessage('Account category added successfully')
    }
    setShowAccountCategoryDialog(false)
    setAccountCategoryInput({ name: '', description: '' })
    setEditingAccountCategory(null)
    setShowSuccessMessage(true)
  }

  const renderCurrencySettings = () => (
    <div className="space-y-6">
      <div>
        <Label htmlFor="default-currency" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Default Currency
        </Label>
        <select
          id="default-currency"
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
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
          Currency symbol will automatically update based on selection
        </p>
      </div>

      <div>
        <Label htmlFor="currency-symbol" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Currency Symbol
        </Label>
        <Input
          id="currency-symbol"
          type="text"
          value={settings.currency.currencySymbol}
          onChange={(e) => setSettings({
            ...settings,
            currency: { ...settings.currency, currencySymbol: e.target.value }
          })}
          className="w-full"
          placeholder="Enter currency symbol"
          maxLength={5}
        />
      </div>

      <div>
        <Label htmlFor="decimal-places" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Decimal Places
        </Label>
        <Input
          id="decimal-places"
          type="number"
          value={settings.currency.decimalPlaces}
          onChange={(e) => setSettings({
            ...settings,
            currency: { ...settings.currency, decimalPlaces: parseInt(e.target.value) || 0 }
          })}
          className="w-full"
          min="0"
          max="4"
        />
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
          Number of decimal places to show (0-4)
        </p>
      </div>
    </div>
  )

  const renderTaxSettings = () => (
    <div className="space-y-6">
      <div>
        <Label htmlFor="tax-rate" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Default Tax Rate (%)
        </Label>
        <Input
          id="tax-rate"
          type="number"
          value={settings.tax.defaultTaxRate}
          onChange={(e) => setSettings({
            ...settings,
            tax: { ...settings.tax, defaultTaxRate: parseInt(e.target.value) || 0 }
          })}
          className="w-full"
          min="0"
          max="100"
        />
      </div>

      <div>
        <Label htmlFor="tax-method" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Tax Calculation Method
        </Label>
        <select
          id="tax-method"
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
        <div className="flex items-center justify-between mb-4">
          <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Tax Categories
          </Label>
          <Button
            onClick={handleAddTaxCategory}
            size="sm"
            className="flex items-center gap-2"
          >
            <Plus className="h-4 w-4" />
            Add Category
          </Button>
        </div>
        <div className="space-y-2">
          {settings.tax.taxCategories.length === 0 ? (
            <p className="text-sm text-gray-500 dark:text-gray-400 py-4 text-center">
              No tax categories added yet. Click "Add Category" to get started.
            </p>
          ) : (
            settings.tax.taxCategories.map((category) => (
              <div
                key={category}
                className="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
              >
                <span className="text-gray-900 dark:text-white font-medium">{category}</span>
                <div className="flex items-center gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleEditTaxCategory(category)}
                    className="h-8 w-8 p-0"
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDeleteTaxCategory(category)}
                    className="h-8 w-8 p-0 text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )

  const renderAccountSettings = () => (
    <div className="space-y-6">
      <div>
        <div className="flex items-center justify-between mb-4">
          <Label className="text-lg font-semibold text-gray-900 dark:text-white">
            Account Categories
          </Label>
          <Button
            onClick={handleAddAccountCategory}
            size="sm"
            className="flex items-center gap-2"
          >
            <Plus className="h-4 w-4" />
            Add Category
          </Button>
        </div>
        <div className="space-y-3">
          {settings.accounts.accountCategories.length === 0 ? (
            <p className="text-sm text-gray-500 dark:text-gray-400 py-8 text-center border border-dashed border-gray-300 dark:border-gray-700 rounded-lg">
              No account categories added yet. Click "Add Category" to get started.
            </p>
          ) : (
            settings.accounts.accountCategories.map((category) => (
              <div
                key={category.name}
                className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
              >
                <div className="flex-1">
                  <h4 className="font-medium text-gray-900 dark:text-white mb-1">
                    {category.name}
                  </h4>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {category.description || 'No description'}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <Badge variant="secondary">{category.count} accounts</Badge>
                  <div className="flex items-center gap-1">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleEditAccountCategory(category)}
                      className="h-8 w-8 p-0"
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDeleteAccountCategory(category.name)}
                      className="h-8 w-8 p-0 text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <Settings className="h-8 w-8" />
            Financial Settings
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Manage your financial configuration and preferences
          </p>
        </div>

        <div className="flex gap-4 mb-6 border-b border-gray-200 dark:border-gray-700">
          {tabs.map((tab) => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 flex items-center gap-2 font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'text-blue-600 dark:text-blue-400 border-b-2 border-blue-600 dark:border-blue-400'
                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                }`}
              >
                <Icon className="h-4 w-4" />
                {tab.label}
              </button>
            )
          })}
        </div>

        <Card>
          <CardHeader>
            <CardTitle>
              {tabs.find((tab) => tab.id === activeTab)?.label}
            </CardTitle>
            <CardDescription>
              {activeTab === 'currency' && 'Configure currency preferences and formatting'}
              {activeTab === 'tax' && 'Manage tax rates and calculation methods'}
              {activeTab === 'accounts' && 'Set up account categories and chart of accounts'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {activeTab === 'currency' && renderCurrencySettings()}
            {activeTab === 'tax' && renderTaxSettings()}
            {activeTab === 'accounts' && renderAccountSettings()}
            
            <div className="mt-8 flex justify-end">
              <Button 
                onClick={handleSave} 
                disabled={isSaving}
                className="flex items-center gap-2"
              >
                {isSaving ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    <Save className="h-4 w-4" />
                    Save Settings
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Success Message */}
        {showSuccessMessage && (
          <div className="fixed bottom-4 right-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 text-green-800 dark:text-green-200 px-4 py-3 rounded-lg shadow-lg flex items-center gap-2 z-50 animate-in slide-in-from-bottom-2">
            <CheckCircle className="h-5 w-5" />
            <span>{message}</span>
            <button
              onClick={() => setShowSuccessMessage(false)}
              className="ml-2 text-green-600 dark:text-green-400 hover:text-green-800 dark:hover:text-green-200"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}

        {/* Error Message */}
        {showErrorMessage && (
          <div className="fixed bottom-4 right-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-800 dark:text-red-200 px-4 py-3 rounded-lg shadow-lg flex items-center gap-2 z-50 animate-in slide-in-from-bottom-2">
            <AlertTriangle className="h-5 w-5" />
            <span>{message}</span>
            <button
              onClick={() => setShowErrorMessage(false)}
              className="ml-2 text-red-600 dark:text-red-400 hover:text-red-800 dark:hover:text-red-200"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>

      {/* Tax Category Dialog */}
      <Dialog open={showTaxCategoryDialog} onOpenChange={setShowTaxCategoryDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {editingTaxCategory ? 'Edit Tax Category' : 'Add Tax Category'}
            </DialogTitle>
            <DialogDescription>
              {editingTaxCategory 
                ? 'Update the tax category name below.'
                : 'Enter a new tax category name to add to your list.'}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <Label htmlFor="tax-category-name">Category Name</Label>
              <Input
                id="tax-category-name"
                value={taxCategoryInput}
                onChange={(e) => setTaxCategoryInput(e.target.value)}
                placeholder="e.g., GST, VAT, Sales Tax"
                className="mt-2"
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    handleSaveTaxCategory()
                  }
                }}
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setShowTaxCategoryDialog(false)
                setTaxCategoryInput('')
                setEditingTaxCategory(null)
              }}
            >
              Cancel
            </Button>
            <Button onClick={handleSaveTaxCategory}>
              {editingTaxCategory ? 'Update' : 'Add'} Category
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Account Category Dialog */}
      <Dialog open={showAccountCategoryDialog} onOpenChange={setShowAccountCategoryDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {editingAccountCategory ? 'Edit Account Category' : 'Add Account Category'}
            </DialogTitle>
            <DialogDescription>
              {editingAccountCategory
                ? 'Update the account category details below.'
                : 'Enter details for a new account category.'}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <Label htmlFor="account-category-name">Category Name</Label>
              <Input
                id="account-category-name"
                value={accountCategoryInput.name}
                onChange={(e) => setAccountCategoryInput({ ...accountCategoryInput, name: e.target.value })}
                placeholder="e.g., Assets, Liabilities"
                className="mt-2"
              />
            </div>
            <div>
              <Label htmlFor="account-category-description">Description</Label>
              <Input
                id="account-category-description"
                value={accountCategoryInput.description}
                onChange={(e) => setAccountCategoryInput({ ...accountCategoryInput, description: e.target.value })}
                placeholder="Brief description of this category"
                className="mt-2"
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    handleSaveAccountCategory()
                  }
                }}
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setShowAccountCategoryDialog(false)
                setAccountCategoryInput({ name: '', description: '' })
                setEditingAccountCategory(null)
              }}
            >
              Cancel
            </Button>
            <Button onClick={handleSaveAccountCategory}>
              {editingAccountCategory ? 'Update' : 'Add'} Category
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
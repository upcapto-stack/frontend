'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowLeft,
  Save,
  RefreshCw,
  Settings,
  DollarSign,
  Building2,
  TrendingUp,
  TrendingDown,
  CheckCircle,
  Clock,
  XCircle,
  Bell,
  Shield,
  FileText,
  BarChart3,
  Users,
  CreditCard
} from 'lucide-react';

interface GeneralSettings {
  defaultCurrency: string;
  financialYear: string;
  decimalPlaces: number;
}

interface TaxSettings {
  cgstRate: number;
  sgstRate: number;
  igstRate: number;
  tdsRate: number;
  taxCalculationMethod: string;
  autoTaxCalculation: boolean;
  applyTaxOnAllTransactions: boolean;
}

interface ApprovalSettings {
  salesApprovalLimit: number;
  expenseApprovalLimit: number;
  paymentApprovalLimit: number;
  journalEntryApprovalLimit: number;
  requireApprovalForHighValue: boolean;
  multiLevelApproval: boolean;
  emailNotifications: boolean;
}

const FinanceSettings = () => {
  const [generalSettings, setGeneralSettings] = useState<GeneralSettings>({
    defaultCurrency: 'INR',
    financialYear: '2024-25',
    decimalPlaces: 2
  });

  const [taxSettings, setTaxSettings] = useState<TaxSettings>({
    cgstRate: 9,
    sgstRate: 9,
    igstRate: 18,
    tdsRate: 2,
    taxCalculationMethod: 'Inclusive',
    autoTaxCalculation: true,
    applyTaxOnAllTransactions: true
  });

  const [approvalSettings, setApprovalSettings] = useState<ApprovalSettings>({
    salesApprovalLimit: 100000,
    expenseApprovalLimit: 50000,
    paymentApprovalLimit: 200000,
    journalEntryApprovalLimit: 500000,
    requireApprovalForHighValue: true,
    multiLevelApproval: true,
    emailNotifications: true
  });

  const [activeTab, setActiveTab] = useState('general');

  const handleGeneralSettingsChange = (field: string, value: string | number) => {
    setGeneralSettings(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleTaxSettingsChange = (field: string, value: string | number | boolean) => {
    setTaxSettings(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleApprovalSettingsChange = (field: string, value: string | number | boolean) => {
    setApprovalSettings(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSaveSettings = () => {
    console.log('Saving settings:', { generalSettings, taxSettings, approvalSettings });
    // Handle save settings logic here
  };

  const tabs = [
    { id: 'general', name: 'General Settings', icon: <Settings className="h-4 w-4" /> },
    { id: 'tax', name: 'Tax Settings', icon: <Building2 className="h-4 w-4" /> },
    { id: 'approval', name: 'Approval Settings', icon: <CheckCircle className="h-4 w-4" /> }
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-4 mb-4">
          'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowLeft,
  Save,
  RefreshCw,
  Settings,
  DollarSign,
  Building2,
  TrendingUp,
  TrendingDown,
  CheckCircle,
  Clock,
  XCircle,
  Bell,
  Shield,
  FileText,
  BarChart3,
  Users,
  CreditCard
} from 'lucide-react';

interface GeneralSettings {
  defaultCurrency: string;
  financialYear: string;
  decimalPlaces: number;
}

interface TaxSettings {
  cgstRate: number;
  sgstRate: number;
  igstRate: number;
  tdsRate: number;
  taxCalculationMethod: string;
  autoTaxCalculation: boolean;
  applyTaxOnAllTransactions: boolean;
}

interface ApprovalSettings {
  salesApprovalLimit: number;
  expenseApprovalLimit: number;
  paymentApprovalLimit: number;
  journalEntryApprovalLimit: number;
  requireApprovalForHighValue: boolean;
  multiLevelApproval: boolean;
  emailNotifications: boolean;
}

const FinanceSettings = () => {
  const [generalSettings, setGeneralSettings] = useState<GeneralSettings>({
    defaultCurrency: 'INR',
    financialYear: '2024-25',
    decimalPlaces: 2
  });

  const [taxSettings, setTaxSettings] = useState<TaxSettings>({
    cgstRate: 9,
    sgstRate: 9,
    igstRate: 18,
    tdsRate: 2,
    taxCalculationMethod: 'Inclusive',
    autoTaxCalculation: true,
    applyTaxOnAllTransactions: true
  });

  const [approvalSettings, setApprovalSettings] = useState<ApprovalSettings>({
    salesApprovalLimit: 100000,
    expenseApprovalLimit: 50000,
    paymentApprovalLimit: 200000,
    journalEntryApprovalLimit: 500000,
    requireApprovalForHighValue: true,
    multiLevelApproval: true,
    emailNotifications: true
  });

  const [activeTab, setActiveTab] = useState('general');

  const handleGeneralSettingsChange = (field: string, value: string | number) => {
    setGeneralSettings(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleTaxSettingsChange = (field: string, value: string | number | boolean) => {
    setTaxSettings(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleApprovalSettingsChange = (field: string, value: string | number | boolean) => {
    setApprovalSettings(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSaveSettings = () => {
    console.log('Saving settings:', { generalSettings, taxSettings, approvalSettings });
    // Handle save settings logic here
  };

  const tabs = [
    { id: 'general', name: 'General Settings', icon: <Settings className="h-4 w-4" /> },
    { id: 'tax', name: 'Tax Settings', icon: <Building2 className="h-4 w-4" /> },
    { id: 'approval', name: 'Approval Settings', icon: <CheckCircle className="h-4 w-4" /> }
  ];

  
  const handleArrowLeftclassNameh4w4mr2Back = () => {
    console.log('<ArrowLeft className="h-4 w-4 mr-2" />
            Back clicked');
    // TODO: Implement <ArrowLeft className="h-4 w-4 mr-2" />
            Back functionality
  };
return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-4 mb-4">
          <Buttonvariant="outline" size="sm" onClick={handleArrowLeftclassNameh4w4mr2Back}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">⚙️ Finance Settings</h1>
            <p className="text-gray-600 mt-2">Configure financial system settings and preferences</p>
          </div>
        </div>
      </div>

      {/* Settings Tabs */}
      <Card className="mb-8 bg-white shadow-sm border border-gray-200">
        <CardContent className="p-6">
          <div className="flex space-x-1 bg-gray-100 rounded-lg p-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'bg-white text-blue-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {tab.icon}
                <span>{tab.name}</span>
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* General Settings */}
      {activeTab === 'general' && (
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">🔧 General Settings</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Default Currency</label>
              <select
                value={generalSettings.defaultCurrency}
                onChange={(e) => handleGeneralSettingsChange('defaultCurrency', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="INR">INR (Indian Rupee)</option>
                <option value="USD">USD (US Dollar)</option>
                <option value="EUR">EUR (Euro)</option>
                <option value="GBP">GBP (British Pound)</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Financial Year</label>
              <select
                value={generalSettings.financialYear}
                onChange={(e) => handleGeneralSettingsChange('financialYear', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="2024-25">2024-25</option>
                <option value="2023-24">2023-24</option>
                <option value="2022-23">2022-23</option>
                <option value="2021-22">2021-22</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Decimal Places</label>
              <select
                value={generalSettings.decimalPlaces}
                onChange={(e) => handleGeneralSettingsChange('decimalPlaces', parseInt(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value={2}>2 (e.g., ₹100.00)</option>
                <option value={3}>3 (e.g., ₹100.000)</option>
                <option value={4}>4 (e.g., ₹100.0000)</option>
              </select>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Tax Settings */}
      {activeTab === 'tax' && (
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">🏛️ Tax Settings</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h4 className="text-md font-semibold text-gray-900 mb-3">Default Tax Rates</h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">CGST Rate (%)</label>
                  <input
                    type="number"
                    value={taxSettings.cgstRate}
                    onChange={(e) => handleTaxSettingsChange('cgstRate', parseFloat(e.target.value))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">SGST Rate (%)</label>
                  <input
                    type="number"
                    value={taxSettings.sgstRate}
                    onChange={(e) => handleTaxSettingsChange('sgstRate', parseFloat(e.target.value))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">IGST Rate (%)</label>
                  <input
                    type="number"
                    value={taxSettings.igstRate}
                    onChange={(e) => handleTaxSettingsChange('igstRate', parseFloat(e.target.value))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">TDS Rate (%)</label>
                  <input
                    type="number"
                    value={taxSettings.tdsRate}
                    onChange={(e) => handleTaxSettingsChange('tdsRate', parseFloat(e.target.value))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Tax Calculation Method</label>
              <select
                value={taxSettings.taxCalculationMethod}
                onChange={(e) => handleTaxSettingsChange('taxCalculationMethod', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="Inclusive">Inclusive (Tax included in price)</option>
                <option value="Exclusive">Exclusive (Tax added to price)</option>
                <option value="Mixed">Mixed (Both methods)</option>
              </select>
            </div>

            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={taxSettings.autoTaxCalculation}
                  onChange={(e) => handleTaxSettingsChange('autoTaxCalculation', e.target.checked)}
                  className="rounded border-gray-300"
                />
                <label className="text-sm text-gray-700">Enable automatic tax calculation</label>
              </div>
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={taxSettings.applyTaxOnAllTransactions}
                  onChange={(e) => handleTaxSettingsChange('applyTaxOnAllTransactions', e.target.checked)}
                  className="rounded border-gray-300"
                />
                <label className="text-sm text-gray-700">Apply tax on all transactions</label>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Approval Settings */}
      {activeTab === 'approval' && (
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">✅ Approval Settings</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h4 className="text-md font-semibold text-gray-900 mb-3">Transaction Approval Limits</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Sales Approval Limit (₹)</label>
                  <input
                    type="number"
                    value={approvalSettings.salesApprovalLimit}
                    onChange={(e) => handleApprovalSettingsChange('salesApprovalLimit', parseInt(e.target.value))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Expense Approval Limit (₹)</label>
                  <input
                    type="number"
                    value={approvalSettings.expenseApprovalLimit}
                    onChange={(e) => handleApprovalSettingsChange('expenseApprovalLimit', parseInt(e.target.value))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Payment Approval Limit (₹)</label>
                  <input
                    type="number"
                    value={approvalSettings.paymentApprovalLimit}
                    onChange={(e) => handleApprovalSettingsChange('paymentApprovalLimit', parseInt(e.target.value))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Journal Entry Approval Limit (₹)</label>
                  <input
                    type="number"
                    value={approvalSettings.journalEntryApprovalLimit}
                    onChange={(e) => handleApprovalSettingsChange('journalEntryApprovalLimit', parseInt(e.target.value))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-md font-semibold text-gray-900 mb-3">Approval Workflow</h4>
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={approvalSettings.requireApprovalForHighValue}
                    onChange={(e) => handleApprovalSettingsChange('requireApprovalForHighValue', e.target.checked)}
                    className="rounded border-gray-300"
                  />
                  <label className="text-sm text-gray-700">Require approval for high-value transactions</label>
                </div>
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={approvalSettings.multiLevelApproval}
                    onChange={(e) => handleApprovalSettingsChange('multiLevelApproval', e.target.checked)}
                    className="rounded border-gray-300"
                  />
                  <label className="text-sm text-gray-700">Multi-level approval for critical transactions</label>
                </div>
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={approvalSettings.emailNotifications}
                    onChange={(e) => handleApprovalSettingsChange('emailNotifications', e.target.checked)}
                    className="rounded border-gray-300"
                  />
                  <label className="text-sm text-gray-700">Email notifications for pending approvals</label>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Save Settings */}
      <div className="flex justify-end space-x-3 mt-8">
        <Button variant="outline">
          <RefreshCw className="h-4 w-4 mr-2" />
          Reset to Defaults
        </Button>
        <Button onClick={handleSaveSettings} className="bg-blue-600 hover:bg-blue-700">
          <Save className="h-4 w-4 mr-2" />
          Save Settings
        </Button>
      </div>
    </div>
  );
};

export default FinanceSettings;

          <div>
            <h1 className="text-3xl font-bold text-gray-900">⚙️ Finance Settings</h1>
            <p className="text-gray-600 mt-2">Configure financial system settings and preferences</p>
          </div>
        </div>
      </div>

      {/* Settings Tabs */}
      <Card className="mb-8 bg-white shadow-sm border border-gray-200">
        <CardContent className="p-6">
          <div className="flex space-x-1 bg-gray-100 rounded-lg p-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'bg-white text-blue-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {tab.icon}
                <span>{tab.name}</span>
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* General Settings */}
      {activeTab === 'general' && (
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">🔧 General Settings</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Default Currency</label>
              <select
                value={generalSettings.defaultCurrency}
                onChange={(e) => handleGeneralSettingsChange('defaultCurrency', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="INR">INR (Indian Rupee)</option>
                <option value="USD">USD (US Dollar)</option>
                <option value="EUR">EUR (Euro)</option>
                <option value="GBP">GBP (British Pound)</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Financial Year</label>
              <select
                value={generalSettings.financialYear}
                onChange={(e) => handleGeneralSettingsChange('financialYear', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="2024-25">2024-25</option>
                <option value="2023-24">2023-24</option>
                <option value="2022-23">2022-23</option>
                <option value="2021-22">2021-22</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Decimal Places</label>
              <select
                value={generalSettings.decimalPlaces}
                onChange={(e) => handleGeneralSettingsChange('decimalPlaces', parseInt(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value={2}>2 (e.g., ₹100.00)</option>
                <option value={3}>3 (e.g., ₹100.000)</option>
                <option value={4}>4 (e.g., ₹100.0000)</option>
              </select>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Tax Settings */}
      {activeTab === 'tax' && (
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">🏛️ Tax Settings</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h4 className="text-md font-semibold text-gray-900 mb-3">Default Tax Rates</h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">CGST Rate (%)</label>
                  <input
                    type="number"
                    value={taxSettings.cgstRate}
                    onChange={(e) => handleTaxSettingsChange('cgstRate', parseFloat(e.target.value))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">SGST Rate (%)</label>
                  <input
                    type="number"
                    value={taxSettings.sgstRate}
                    onChange={(e) => handleTaxSettingsChange('sgstRate', parseFloat(e.target.value))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">IGST Rate (%)</label>
                  <input
                    type="number"
                    value={taxSettings.igstRate}
                    onChange={(e) => handleTaxSettingsChange('igstRate', parseFloat(e.target.value))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">TDS Rate (%)</label>
                  <input
                    type="number"
                    value={taxSettings.tdsRate}
                    onChange={(e) => handleTaxSettingsChange('tdsRate', parseFloat(e.target.value))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Tax Calculation Method</label>
              <select
                value={taxSettings.taxCalculationMethod}
                onChange={(e) => handleTaxSettingsChange('taxCalculationMethod', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="Inclusive">Inclusive (Tax included in price)</option>
                <option value="Exclusive">Exclusive (Tax added to price)</option>
                <option value="Mixed">Mixed (Both methods)</option>
              </select>
            </div>

            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={taxSettings.autoTaxCalculation}
                  onChange={(e) => handleTaxSettingsChange('autoTaxCalculation', e.target.checked)}
                  className="rounded border-gray-300"
                />
                <label className="text-sm text-gray-700">Enable automatic tax calculation</label>
              </div>
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={taxSettings.applyTaxOnAllTransactions}
                  onChange={(e) => handleTaxSettingsChange('applyTaxOnAllTransactions', e.target.checked)}
                  className="rounded border-gray-300"
                />
                <label className="text-sm text-gray-700">Apply tax on all transactions</label>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Approval Settings */}
      {activeTab === 'approval' && (
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">✅ Approval Settings</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h4 className="text-md font-semibold text-gray-900 mb-3">Transaction Approval Limits</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Sales Approval Limit (₹)</label>
                  <input
                    type="number"
                    value={approvalSettings.salesApprovalLimit}
                    onChange={(e) => handleApprovalSettingsChange('salesApprovalLimit', parseInt(e.target.value))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Expense Approval Limit (₹)</label>
                  <input
                    type="number"
                    value={approvalSettings.expenseApprovalLimit}
                    onChange={(e) => handleApprovalSettingsChange('expenseApprovalLimit', parseInt(e.target.value))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Payment Approval Limit (₹)</label>
                  <input
                    type="number"
                    value={approvalSettings.paymentApprovalLimit}
                    onChange={(e) => handleApprovalSettingsChange('paymentApprovalLimit', parseInt(e.target.value))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Journal Entry Approval Limit (₹)</label>
                  <input
                    type="number"
                    value={approvalSettings.journalEntryApprovalLimit}
                    onChange={(e) => handleApprovalSettingsChange('journalEntryApprovalLimit', parseInt(e.target.value))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-md font-semibold text-gray-900 mb-3">Approval Workflow</h4>
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={approvalSettings.requireApprovalForHighValue}
                    onChange={(e) => handleApprovalSettingsChange('requireApprovalForHighValue', e.target.checked)}
                    className="rounded border-gray-300"
                  />
                  <label className="text-sm text-gray-700">Require approval for high-value transactions</label>
                </div>
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={approvalSettings.multiLevelApproval}
                    onChange={(e) => handleApprovalSettingsChange('multiLevelApproval', e.target.checked)}
                    className="rounded border-gray-300"
                  />
                  <label className="text-sm text-gray-700">Multi-level approval for critical transactions</label>
                </div>
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={approvalSettings.emailNotifications}
                    onChange={(e) => handleApprovalSettingsChange('emailNotifications', e.target.checked)}
                    className="rounded border-gray-300"
                  />
                  <label className="text-sm text-gray-700">Email notifications for pending approvals</label>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Save Settings */}
      <div className="flex justify-end space-x-3 mt-8">
        'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowLeft,
  Save,
  RefreshCw,
  Settings,
  DollarSign,
  Building2,
  TrendingUp,
  TrendingDown,
  CheckCircle,
  Clock,
  XCircle,
  Bell,
  Shield,
  FileText,
  BarChart3,
  Users,
  CreditCard
} from 'lucide-react';

interface GeneralSettings {
  defaultCurrency: string;
  financialYear: string;
  decimalPlaces: number;
}

interface TaxSettings {
  cgstRate: number;
  sgstRate: number;
  igstRate: number;
  tdsRate: number;
  taxCalculationMethod: string;
  autoTaxCalculation: boolean;
  applyTaxOnAllTransactions: boolean;
}

interface ApprovalSettings {
  salesApprovalLimit: number;
  expenseApprovalLimit: number;
  paymentApprovalLimit: number;
  journalEntryApprovalLimit: number;
  requireApprovalForHighValue: boolean;
  multiLevelApproval: boolean;
  emailNotifications: boolean;
}

const FinanceSettings = () => {
  const [generalSettings, setGeneralSettings] = useState<GeneralSettings>({
    defaultCurrency: 'INR',
    financialYear: '2024-25',
    decimalPlaces: 2
  });

  const [taxSettings, setTaxSettings] = useState<TaxSettings>({
    cgstRate: 9,
    sgstRate: 9,
    igstRate: 18,
    tdsRate: 2,
    taxCalculationMethod: 'Inclusive',
    autoTaxCalculation: true,
    applyTaxOnAllTransactions: true
  });

  const [approvalSettings, setApprovalSettings] = useState<ApprovalSettings>({
    salesApprovalLimit: 100000,
    expenseApprovalLimit: 50000,
    paymentApprovalLimit: 200000,
    journalEntryApprovalLimit: 500000,
    requireApprovalForHighValue: true,
    multiLevelApproval: true,
    emailNotifications: true
  });

  const [activeTab, setActiveTab] = useState('general');

  const handleGeneralSettingsChange = (field: string, value: string | number) => {
    setGeneralSettings(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleTaxSettingsChange = (field: string, value: string | number | boolean) => {
    setTaxSettings(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleApprovalSettingsChange = (field: string, value: string | number | boolean) => {
    setApprovalSettings(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSaveSettings = () => {
    console.log('Saving settings:', { generalSettings, taxSettings, approvalSettings });
    // Handle save settings logic here
  };

  const tabs = [
    { id: 'general', name: 'General Settings', icon: <Settings className="h-4 w-4" /> },
    { id: 'tax', name: 'Tax Settings', icon: <Building2 className="h-4 w-4" /> },
    { id: 'approval', name: 'Approval Settings', icon: <CheckCircle className="h-4 w-4" /> }
  ];

  
  const handleRefreshCwclassNameh4w4mr2ResettoDefaults = () => {
    console.log('<RefreshCw className="h-4 w-4 mr-2" />
          Reset to Defaults clicked');
    // TODO: Implement <RefreshCw className="h-4 w-4 mr-2" />
          Reset to Defaults functionality
  };
return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-4 mb-4">
          <Button variant="outline" size="sm">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">⚙️ Finance Settings</h1>
            <p className="text-gray-600 mt-2">Configure financial system settings and preferences</p>
          </div>
        </div>
      </div>

      {/* Settings Tabs */}
      <Card className="mb-8 bg-white shadow-sm border border-gray-200">
        <CardContent className="p-6">
          <div className="flex space-x-1 bg-gray-100 rounded-lg p-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'bg-white text-blue-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {tab.icon}
                <span>{tab.name}</span>
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* General Settings */}
      {activeTab === 'general' && (
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">🔧 General Settings</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Default Currency</label>
              <select
                value={generalSettings.defaultCurrency}
                onChange={(e) => handleGeneralSettingsChange('defaultCurrency', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="INR">INR (Indian Rupee)</option>
                <option value="USD">USD (US Dollar)</option>
                <option value="EUR">EUR (Euro)</option>
                <option value="GBP">GBP (British Pound)</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Financial Year</label>
              <select
                value={generalSettings.financialYear}
                onChange={(e) => handleGeneralSettingsChange('financialYear', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="2024-25">2024-25</option>
                <option value="2023-24">2023-24</option>
                <option value="2022-23">2022-23</option>
                <option value="2021-22">2021-22</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Decimal Places</label>
              <select
                value={generalSettings.decimalPlaces}
                onChange={(e) => handleGeneralSettingsChange('decimalPlaces', parseInt(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value={2}>2 (e.g., ₹100.00)</option>
                <option value={3}>3 (e.g., ₹100.000)</option>
                <option value={4}>4 (e.g., ₹100.0000)</option>
              </select>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Tax Settings */}
      {activeTab === 'tax' && (
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">🏛️ Tax Settings</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h4 className="text-md font-semibold text-gray-900 mb-3">Default Tax Rates</h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">CGST Rate (%)</label>
                  <input
                    type="number"
                    value={taxSettings.cgstRate}
                    onChange={(e) => handleTaxSettingsChange('cgstRate', parseFloat(e.target.value))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">SGST Rate (%)</label>
                  <input
                    type="number"
                    value={taxSettings.sgstRate}
                    onChange={(e) => handleTaxSettingsChange('sgstRate', parseFloat(e.target.value))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">IGST Rate (%)</label>
                  <input
                    type="number"
                    value={taxSettings.igstRate}
                    onChange={(e) => handleTaxSettingsChange('igstRate', parseFloat(e.target.value))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">TDS Rate (%)</label>
                  <input
                    type="number"
                    value={taxSettings.tdsRate}
                    onChange={(e) => handleTaxSettingsChange('tdsRate', parseFloat(e.target.value))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Tax Calculation Method</label>
              <select
                value={taxSettings.taxCalculationMethod}
                onChange={(e) => handleTaxSettingsChange('taxCalculationMethod', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="Inclusive">Inclusive (Tax included in price)</option>
                <option value="Exclusive">Exclusive (Tax added to price)</option>
                <option value="Mixed">Mixed (Both methods)</option>
              </select>
            </div>

            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={taxSettings.autoTaxCalculation}
                  onChange={(e) => handleTaxSettingsChange('autoTaxCalculation', e.target.checked)}
                  className="rounded border-gray-300"
                />
                <label className="text-sm text-gray-700">Enable automatic tax calculation</label>
              </div>
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={taxSettings.applyTaxOnAllTransactions}
                  onChange={(e) => handleTaxSettingsChange('applyTaxOnAllTransactions', e.target.checked)}
                  className="rounded border-gray-300"
                />
                <label className="text-sm text-gray-700">Apply tax on all transactions</label>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Approval Settings */}
      {activeTab === 'approval' && (
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">✅ Approval Settings</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h4 className="text-md font-semibold text-gray-900 mb-3">Transaction Approval Limits</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Sales Approval Limit (₹)</label>
                  <input
                    type="number"
                    value={approvalSettings.salesApprovalLimit}
                    onChange={(e) => handleApprovalSettingsChange('salesApprovalLimit', parseInt(e.target.value))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Expense Approval Limit (₹)</label>
                  <input
                    type="number"
                    value={approvalSettings.expenseApprovalLimit}
                    onChange={(e) => handleApprovalSettingsChange('expenseApprovalLimit', parseInt(e.target.value))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Payment Approval Limit (₹)</label>
                  <input
                    type="number"
                    value={approvalSettings.paymentApprovalLimit}
                    onChange={(e) => handleApprovalSettingsChange('paymentApprovalLimit', parseInt(e.target.value))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Journal Entry Approval Limit (₹)</label>
                  <input
                    type="number"
                    value={approvalSettings.journalEntryApprovalLimit}
                    onChange={(e) => handleApprovalSettingsChange('journalEntryApprovalLimit', parseInt(e.target.value))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-md font-semibold text-gray-900 mb-3">Approval Workflow</h4>
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={approvalSettings.requireApprovalForHighValue}
                    onChange={(e) => handleApprovalSettingsChange('requireApprovalForHighValue', e.target.checked)}
                    className="rounded border-gray-300"
                  />
                  <label className="text-sm text-gray-700">Require approval for high-value transactions</label>
                </div>
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={approvalSettings.multiLevelApproval}
                    onChange={(e) => handleApprovalSettingsChange('multiLevelApproval', e.target.checked)}
                    className="rounded border-gray-300"
                  />
                  <label className="text-sm text-gray-700">Multi-level approval for critical transactions</label>
                </div>
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={approvalSettings.emailNotifications}
                    onChange={(e) => handleApprovalSettingsChange('emailNotifications', e.target.checked)}
                    className="rounded border-gray-300"
                  />
                  <label className="text-sm text-gray-700">Email notifications for pending approvals</label>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Save Settings */}
      <div className="flex justify-end space-x-3 mt-8">
        <Buttonvariant="outline" onClick={handleRefreshCwclassNameh4w4mr2ResettoDefaults}>
          <RefreshCw className="h-4 w-4 mr-2" />
          Reset to Defaults
        </Button>
        <Button onClick={handleSaveSettings} className="bg-blue-600 hover:bg-blue-700">
          <Save className="h-4 w-4 mr-2" />
          Save Settings
        </Button>
      </div>
    </div>
  );
};

export default FinanceSettings;

        <Button onClick={handleSaveSettings} className="bg-blue-600 hover:bg-blue-700">
          <Save className="h-4 w-4 mr-2" />
          Save Settings
        </Button>
      </div>
    </div>
  );
};

export default FinanceSettings;

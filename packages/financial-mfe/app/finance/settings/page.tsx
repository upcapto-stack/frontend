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
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';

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

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Finance Settings</h1>
              <p className="text-gray-600 mt-1">Configure financial system settings</p>
            </div>
          </div>
          <Button onClick={handleSaveSettings} className="flex items-center gap-2">
            <Save className="h-4 w-4" />
            Save Settings
          </Button>
        </div>
      </div>

      {/* Settings Tabs */}
      <Tabs defaultValue="general" className="space-y-6">
        <TabsList className="grid w-full max-w-md grid-cols-3">
          <TabsTrigger value="general" className="flex items-center gap-2">
            <Settings className="h-4 w-4" />
            General
          </TabsTrigger>
          <TabsTrigger value="tax" className="flex items-center gap-2">
            <Building2 className="h-4 w-4" />
            Tax
          </TabsTrigger>
          <TabsTrigger value="approval" className="flex items-center gap-2">
            <CheckCircle className="h-4 w-4" />
            Approval
          </TabsTrigger>
        </TabsList>

        {/* General Settings */}
        <TabsContent value="general" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>General Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="defaultCurrency">Default Currency</Label>
                  <Select
                    value={generalSettings.defaultCurrency}
                    onValueChange={(value) => handleGeneralSettingsChange('defaultCurrency', value)}
                  >
                    <SelectTrigger id="defaultCurrency">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="INR">INR (₹)</SelectItem>
                      <SelectItem value="USD">USD ($)</SelectItem>
                      <SelectItem value="EUR">EUR (€)</SelectItem>
                      <SelectItem value="GBP">GBP (£)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="financialYear">Financial Year</Label>
                  <Select
                    value={generalSettings.financialYear}
                    onValueChange={(value) => handleGeneralSettingsChange('financialYear', value)}
                  >
                    <SelectTrigger id="financialYear">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="2024-25">2024-25</SelectItem>
                      <SelectItem value="2023-24">2023-24</SelectItem>
                      <SelectItem value="2025-26">2025-26</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="decimalPlaces">Decimal Places</Label>
                  <Input
                    id="decimalPlaces"
                    type="number"
                    min="0"
                    max="4"
                    value={generalSettings.decimalPlaces}
                    onChange={(e) => handleGeneralSettingsChange('decimalPlaces', parseInt(e.target.value) || 0)}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Tax Settings */}
        <TabsContent value="tax" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Tax Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="cgstRate">CGST Rate (%)</Label>
                  <Input
                    id="cgstRate"
                    type="number"
                    step="0.01"
                    value={taxSettings.cgstRate}
                    onChange={(e) => handleTaxSettingsChange('cgstRate', parseFloat(e.target.value) || 0)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="sgstRate">SGST Rate (%)</Label>
                  <Input
                    id="sgstRate"
                    type="number"
                    step="0.01"
                    value={taxSettings.sgstRate}
                    onChange={(e) => handleTaxSettingsChange('sgstRate', parseFloat(e.target.value) || 0)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="igstRate">IGST Rate (%)</Label>
                  <Input
                    id="igstRate"
                    type="number"
                    step="0.01"
                    value={taxSettings.igstRate}
                    onChange={(e) => handleTaxSettingsChange('igstRate', parseFloat(e.target.value) || 0)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="tdsRate">TDS Rate (%)</Label>
                  <Input
                    id="tdsRate"
                    type="number"
                    step="0.01"
                    value={taxSettings.tdsRate}
                    onChange={(e) => handleTaxSettingsChange('tdsRate', parseFloat(e.target.value) || 0)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="taxCalculationMethod">Tax Calculation Method</Label>
                  <Select
                    value={taxSettings.taxCalculationMethod}
                    onValueChange={(value) => handleTaxSettingsChange('taxCalculationMethod', value)}
                  >
                    <SelectTrigger id="taxCalculationMethod">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Inclusive">Inclusive</SelectItem>
                      <SelectItem value="Exclusive">Exclusive</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-4 pt-4 border-t">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label htmlFor="autoTaxCalculation">Auto Tax Calculation</Label>
                    <p className="text-sm text-gray-500">Automatically calculate tax on transactions</p>
                  </div>
                  <Switch
                    id="autoTaxCalculation"
                    checked={taxSettings.autoTaxCalculation}
                    onCheckedChange={(checked) => handleTaxSettingsChange('autoTaxCalculation', checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label htmlFor="applyTaxOnAllTransactions">Apply Tax on All Transactions</Label>
                    <p className="text-sm text-gray-500">Apply tax by default on all financial transactions</p>
                  </div>
                  <Switch
                    id="applyTaxOnAllTransactions"
                    checked={taxSettings.applyTaxOnAllTransactions}
                    onCheckedChange={(checked) => handleTaxSettingsChange('applyTaxOnAllTransactions', checked)}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Approval Settings */}
        <TabsContent value="approval" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Approval Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="salesApprovalLimit">Sales Approval Limit (₹)</Label>
                  <Input
                    id="salesApprovalLimit"
                    type="number"
                    value={approvalSettings.salesApprovalLimit}
                    onChange={(e) => handleApprovalSettingsChange('salesApprovalLimit', parseFloat(e.target.value) || 0)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="expenseApprovalLimit">Expense Approval Limit (₹)</Label>
                  <Input
                    id="expenseApprovalLimit"
                    type="number"
                    value={approvalSettings.expenseApprovalLimit}
                    onChange={(e) => handleApprovalSettingsChange('expenseApprovalLimit', parseFloat(e.target.value) || 0)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="paymentApprovalLimit">Payment Approval Limit (₹)</Label>
                  <Input
                    id="paymentApprovalLimit"
                    type="number"
                    value={approvalSettings.paymentApprovalLimit}
                    onChange={(e) => handleApprovalSettingsChange('paymentApprovalLimit', parseFloat(e.target.value) || 0)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="journalEntryApprovalLimit">Journal Entry Approval Limit (₹)</Label>
                  <Input
                    id="journalEntryApprovalLimit"
                    type="number"
                    value={approvalSettings.journalEntryApprovalLimit}
                    onChange={(e) => handleApprovalSettingsChange('journalEntryApprovalLimit', parseFloat(e.target.value) || 0)}
                  />
                </div>
              </div>

              <div className="space-y-4 pt-4 border-t">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label htmlFor="requireApprovalForHighValue">Require Approval for High Value Transactions</Label>
                    <p className="text-sm text-gray-500">Transactions exceeding limits require approval</p>
                  </div>
                  <Switch
                    id="requireApprovalForHighValue"
                    checked={approvalSettings.requireApprovalForHighValue}
                    onCheckedChange={(checked) => handleApprovalSettingsChange('requireApprovalForHighValue', checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label htmlFor="multiLevelApproval">Multi-Level Approval</Label>
                    <p className="text-sm text-gray-500">Enable multi-level approval workflow</p>
                  </div>
                  <Switch
                    id="multiLevelApproval"
                    checked={approvalSettings.multiLevelApproval}
                    onCheckedChange={(checked) => handleApprovalSettingsChange('multiLevelApproval', checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label htmlFor="emailNotifications">Email Notifications</Label>
                    <p className="text-sm text-gray-500">Send email notifications for approval requests</p>
                  </div>
                  <Switch
                    id="emailNotifications"
                    checked={approvalSettings.emailNotifications}
                    onCheckedChange={(checked) => handleApprovalSettingsChange('emailNotifications', checked)}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default FinanceSettings;
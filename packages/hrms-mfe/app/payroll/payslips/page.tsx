'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Receipt, Send, Download, Printer, Mail, MessageSquare, FileText, CheckCircle, Clock, AlertTriangle, Eye, Settings, Users, Calendar, Bell, Smartphone, Laptop } from 'lucide-react'

export default function PayslipGenerationPage() {
  const [payslipData, setPayslipData] = useState({
    month: 'January',
    year: '2024',
    payrollDate: '2024-01-31',
    totalEmployees: 150,
    generated: 150,
    status: 'Ready for Distribution',
    distribution: 'Pending'
  })
  const [generationStatus, setGenerationStatus] = useState({
    generated: 150,
    pdfCreated: 150,
    emailReady: 150,
    emailSent: 0,
    smsSent: 0
  })
  const [distributionOptions, setDistributionOptions] = useState({
    email: true,
    sms: true,
    whatsapp: true,
    pdfDownload: true,
    print: true
  })
  const [template, setTemplate] = useState('Standard Payslip Template')
  const [language, setLanguage] = useState('English')
  const [format, setFormat] = useState('PDF')
  const [branding, setBranding] = useState('LensTrack Logo')
  const [loading, setLoading] = useState(false)

  const templates = ['Standard Payslip Template', 'Detailed Payslip Template', 'Simple Payslip Template']
  const languages = ['English', 'Hindi', 'Marathi', 'Gujarati']
  const formats = ['PDF', 'Excel', 'Word']
  const brandingOptions = ['LensTrack Logo', 'Company Logo', 'No Logo']

  const handleSendAll = () => {
    setLoading(true)
    alert('Sending all payslips...')
    setTimeout(() => setLoading(false), 2000)
  }

  const handleSendSMS = () => {
    alert('Sending SMS notifications...')
  }

  const handleDownloadAll = () => {
    alert('Downloading all payslips...')
  }

  const handlePrintAll = () => {
    alert('Printing all payslips...')
  }

  const handleSettings = () => {
    alert('Opening payslip settings...')
  }

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/payroll">
              'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Receipt, Send, Download, Printer, Mail, MessageSquare, FileText, CheckCircle, Clock, AlertTriangle, Eye, Settings, Users, Calendar, Bell, Smartphone, Laptop } from 'lucide-react'

export default function PayslipGenerationPage() {
  const [payslipData, setPayslipData] = useState({
    month: 'January',
    year: '2024',
    payrollDate: '2024-01-31',
    totalEmployees: 150,
    generated: 150,
    status: 'Ready for Distribution',
    distribution: 'Pending'
  })
  const [generationStatus, setGenerationStatus] = useState({
    generated: 150,
    pdfCreated: 150,
    emailReady: 150,
    emailSent: 0,
    smsSent: 0
  })
  const [distributionOptions, setDistributionOptions] = useState({
    email: true,
    sms: true,
    whatsapp: true,
    pdfDownload: true,
    print: true
  })
  const [template, setTemplate] = useState('Standard Payslip Template')
  const [language, setLanguage] = useState('English')
  const [format, setFormat] = useState('PDF')
  const [branding, setBranding] = useState('LensTrack Logo')
  const [loading, setLoading] = useState(false)

  const templates = ['Standard Payslip Template', 'Detailed Payslip Template', 'Simple Payslip Template']
  const languages = ['English', 'Hindi', 'Marathi', 'Gujarati']
  const formats = ['PDF', 'Excel', 'Word']
  const brandingOptions = ['LensTrack Logo', 'Company Logo', 'No Logo']

  const handleSendAll = () => {
    setLoading(true)
    alert('Sending all payslips...')
    setTimeout(() => setLoading(false), 2000)
  }

  const handleSendSMS = () => {
    alert('Sending SMS notifications...')
  }

  const handleDownloadAll = () => {
    alert('Downloading all payslips...')
  }

  const handlePrintAll = () => {
    alert('Printing all payslips...')
  }

  const handleSettings = () => {
    alert('Opening payslip settings...')
  }

  
  const handleArrowLeftclassNamew4h4spanclassNamehiddensminlineBacktoPayrollDashboardspanspanclassNamesmhiddenBackspan = () => {
    console.log('<ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Payroll Dashboard</span>
                <span className="sm:hidden">Back</span> clicked');
    // TODO: Implement <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Payroll Dashboard</span>
                <span className="sm:hidden">Back</span> functionality
  };
return (
    <AppLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/payroll">
              <Buttonvariant="outline" className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base" onClick={handleArrowLeftclassNamew4h4spanclassNamehiddensminlineBacktoPayrollDashboardspanspanclassNamesmhiddenBackspan}>
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Payroll Dashboard</span>
                <span className="sm:hidden">Back</span>
              </Button>
            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <Receipt className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">📄 Payslip Generation & Distribution</span>
                <span className="sm:hidden">📄 Payslips</span>
              </h1>
            </div>
            <div className="flex space-x-2">
              <Button 
                onClick={handleSendAll}
                disabled={loading}
                className="bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base px-3 sm:px-4 py-2"
              >
                <Send className="w-4 h-4 mr-1 sm:mr-2" />
                {loading ? 'Sending...' : 'Send All Payslips'}
              </Button>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Generate and distribute employee payslips
          </p>
        </div>

        <div className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Payslip Period */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📅 Payslip Period
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Configure payslip period and settings
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Month</Label>
                  <Select value={payslipData.month} onValueChange={(value) => setPayslipData(prev => ({ ...prev, month: value }))}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select month" />
                    </SelectTrigger>
                    <SelectContent>
                      {['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'].map((month) => (
                        <SelectItem key={month} value={month}>
                          {month}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Year</Label>
                  <Select value={payslipData.year} onValueChange={(value) => setPayslipData(prev => ({ ...prev, year: value }))}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select year" />
                    </SelectTrigger>
                    <SelectContent>
                      {['2024', '2023', '2022'].map((year) => (
                        <SelectItem key={year} value={year}>
                          {year}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Total Employees</Label>
                  <Input
                    type="number"
                    value={payslipData.totalEmployees}
                    onChange={(e) => setPayslipData(prev => ({ ...prev, totalEmployees: parseInt(e.target.value) }))}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    readOnly
                  />
                </div>

                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Generated</Label>
                  <Input
                    type="number"
                    value={payslipData.generated}
                    onChange={(e) => setPayslipData(prev => ({ ...prev, generated: parseInt(e.target.value) }))}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    readOnly
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Generation Status */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📊 Generation Status
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Payslip generation progress and status
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2 sm:gap-3 lg:gap-4">
                <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border border-green-200 dark:border-green-700">
                  <CardContent className="p-4 text-center">
                    <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-green-900 dark:text-green-100">{generationStatus.generated}</h3>
                    <p className="text-sm text-green-700 dark:text-green-300">Generated (100%)</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border border-blue-200 dark:border-blue-700">
                  <CardContent className="p-4 text-center">
                    <FileText className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-blue-900 dark:text-blue-100">{generationStatus.pdfCreated}</h3>
                    <p className="text-sm text-blue-700 dark:text-blue-300">PDF Created (100%)</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border border-purple-200 dark:border-purple-700">
                  <CardContent className="p-4 text-center">
                    <Mail className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-purple-900 dark:text-purple-100">{generationStatus.emailReady}</h3>
                    <p className="text-sm text-purple-700 dark:text-purple-300">Email Ready (100%)</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 border border-orange-200 dark:border-orange-700">
                  <CardContent className="p-4 text-center">
                    <Clock className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-orange-900 dark:text-orange-100">{generationStatus.emailSent}</h3>
                    <p className="text-sm text-orange-700 dark:text-orange-300">Email Sent (0%)</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-teal-50 to-teal-100 dark:from-teal-900/20 dark:to-teal-800/20 border border-teal-200 dark:border-teal-700">
                  <CardContent className="p-4 text-center">
                    <MessageSquare className="w-8 h-8 text-teal-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-teal-900 dark:text-teal-100">{generationStatus.smsSent}</h3>
                    <p className="text-sm text-teal-700 dark:text-teal-300">SMS Sent (0%)</p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>

          {/* Distribution Options */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📧 Distribution Options
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Configure how payslips will be distributed to employees
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="email"
                      checked={distributionOptions.email}
                      onCheckedChange={(checked) => setDistributionOptions(prev => ({ ...prev, email: checked as boolean }))}
                      className="w-4 h-4"
                    />
                    <Label htmlFor="email" className="text-sm text-gray-700 dark:text-gray-300">
                      <Mail className="w-4 h-4 inline mr-2" />
                      Send via Email ({payslipData.totalEmployees} employees)
                    </Label>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="sms"
                      checked={distributionOptions.sms}
                      onCheckedChange={(checked) => setDistributionOptions(prev => ({ ...prev, sms: checked as boolean }))}
                      className="w-4 h-4"
                    />
                    <Label htmlFor="sms" className="text-sm text-gray-700 dark:text-gray-300">
                      <MessageSquare className="w-4 h-4 inline mr-2" />
                      Send via SMS ({payslipData.totalEmployees} employees)
                    </Label>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="whatsapp"
                      checked={distributionOptions.whatsapp}
                      onCheckedChange={(checked) => setDistributionOptions(prev => ({ ...prev, whatsapp: checked as boolean }))}
                      className="w-4 h-4"
                    />
                    <Label htmlFor="whatsapp" className="text-sm text-gray-700 dark:text-gray-300">
                      <Smartphone className="w-4 h-4 inline mr-2" />
                      Send via WhatsApp ({payslipData.totalEmployees} employees)
                    </Label>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="pdfDownload"
                      checked={distributionOptions.pdfDownload}
                      onCheckedChange={(checked) => setDistributionOptions(prev => ({ ...prev, pdfDownload: checked as boolean }))}
                      className="w-4 h-4"
                    />
                    <Label htmlFor="pdfDownload" className="text-sm text-gray-700 dark:text-gray-300">
                      <Download className="w-4 h-4 inline mr-2" />
                      Generate PDF for Download ({payslipData.totalEmployees} employees)
                    </Label>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="print"
                      checked={distributionOptions.print}
                      onCheckedChange={(checked) => setDistributionOptions(prev => ({ ...prev, print: checked as boolean }))}
                      className="w-4 h-4"
                    />
                    <Label htmlFor="print" className="text-sm text-gray-700 dark:text-gray-300">
                      <Printer className="w-4 h-4 inline mr-2" />
                      Print Physical Copies ({payslipData.totalEmployees} employees)
                    </Label>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Payslip Templates */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📋 Payslip Templates
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Configure payslip template and formatting options
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Template</Label>
                  <Select value={template} onValueChange={setTemplate}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select template" />
                    </SelectTrigger>
                    <SelectContent>
                      {templates.map((templateOption) => (
                        <SelectItem key={templateOption} value={templateOption}>
                          {templateOption}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Language</Label>
                  <Select value={language} onValueChange={setLanguage}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select language" />
                    </SelectTrigger>
                    <SelectContent>
                      {languages.map((lang) => (
                        <SelectItem key={lang} value={lang}>
                          {lang}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Format</Label>
                  <Select value={format} onValueChange={setFormat}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select format" />
                    </SelectTrigger>
                    <SelectContent>
                      {formats.map((formatOption) => (
                        <SelectItem key={formatOption} value={formatOption}>
                          {formatOption}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Branding</Label>
                  <Select value={branding} onValueChange={setBranding}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select branding" />
                    </SelectTrigger>
                    <SelectContent>
                      {brandingOptions.map((brand) => (
                        <SelectItem key={brand} value={brand}>
                          {brand}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Distribution Actions */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🚀 Distribution Actions
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Execute payslip distribution operations
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4">
                <Button 
                  onClick={handleSendAll}
                  disabled={loading}
                  className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Send className="w-4 h-4 mr-2" />
                  {loading ? 'Sending...' : 'Send All'}
                </Button>
                <Button 
                  onClick={handleSendSMS}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <MessageSquare className="w-4 h-4 mr-2" />
                  Send SMS
                </Button>
                <Button 
                  onClick={handleDownloadAll}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download All
                </Button>
                <Button 
                  onClick={handlePrintAll}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Printer className="w-4 h-4 mr-2" />
                  Print All
                </Button>
                <Button 
                  onClick={handleSettings}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Settings className="w-4 h-4 mr-2" />
                  Settings
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  )
}

            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <Receipt className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">📄 Payslip Generation & Distribution</span>
                <span className="sm:hidden">📄 Payslips</span>
              </h1>
            </div>
            <div className="flex space-x-2">
              <Button 
                onClick={handleSendAll}
                disabled={loading}
                className="bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base px-3 sm:px-4 py-2"
              >
                <Send className="w-4 h-4 mr-1 sm:mr-2" />
                {loading ? 'Sending...' : 'Send All Payslips'}
              </Button>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Generate and distribute employee payslips
          </p>
        </div>

        <div className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Payslip Period */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📅 Payslip Period
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Configure payslip period and settings
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Month</Label>
                  <Select value={payslipData.month} onValueChange={(value) => setPayslipData(prev => ({ ...prev, month: value }))}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select month" />
                    </SelectTrigger>
                    <SelectContent>
                      {['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'].map((month) => (
                        <SelectItem key={month} value={month}>
                          {month}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Year</Label>
                  <Select value={payslipData.year} onValueChange={(value) => setPayslipData(prev => ({ ...prev, year: value }))}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select year" />
                    </SelectTrigger>
                    <SelectContent>
                      {['2024', '2023', '2022'].map((year) => (
                        <SelectItem key={year} value={year}>
                          {year}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Total Employees</Label>
                  <Input
                    type="number"
                    value={payslipData.totalEmployees}
                    onChange={(e) => setPayslipData(prev => ({ ...prev, totalEmployees: parseInt(e.target.value) }))}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    readOnly
                  />
                </div>

                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Generated</Label>
                  <Input
                    type="number"
                    value={payslipData.generated}
                    onChange={(e) => setPayslipData(prev => ({ ...prev, generated: parseInt(e.target.value) }))}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    readOnly
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Generation Status */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📊 Generation Status
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Payslip generation progress and status
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2 sm:gap-3 lg:gap-4">
                <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border border-green-200 dark:border-green-700">
                  <CardContent className="p-4 text-center">
                    <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-green-900 dark:text-green-100">{generationStatus.generated}</h3>
                    <p className="text-sm text-green-700 dark:text-green-300">Generated (100%)</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border border-blue-200 dark:border-blue-700">
                  <CardContent className="p-4 text-center">
                    <FileText className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-blue-900 dark:text-blue-100">{generationStatus.pdfCreated}</h3>
                    <p className="text-sm text-blue-700 dark:text-blue-300">PDF Created (100%)</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border border-purple-200 dark:border-purple-700">
                  <CardContent className="p-4 text-center">
                    <Mail className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-purple-900 dark:text-purple-100">{generationStatus.emailReady}</h3>
                    <p className="text-sm text-purple-700 dark:text-purple-300">Email Ready (100%)</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 border border-orange-200 dark:border-orange-700">
                  <CardContent className="p-4 text-center">
                    <Clock className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-orange-900 dark:text-orange-100">{generationStatus.emailSent}</h3>
                    <p className="text-sm text-orange-700 dark:text-orange-300">Email Sent (0%)</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-teal-50 to-teal-100 dark:from-teal-900/20 dark:to-teal-800/20 border border-teal-200 dark:border-teal-700">
                  <CardContent className="p-4 text-center">
                    <MessageSquare className="w-8 h-8 text-teal-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-teal-900 dark:text-teal-100">{generationStatus.smsSent}</h3>
                    <p className="text-sm text-teal-700 dark:text-teal-300">SMS Sent (0%)</p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>

          {/* Distribution Options */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📧 Distribution Options
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Configure how payslips will be distributed to employees
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="email"
                      checked={distributionOptions.email}
                      onCheckedChange={(checked) => setDistributionOptions(prev => ({ ...prev, email: checked as boolean }))}
                      className="w-4 h-4"
                    />
                    <Label htmlFor="email" className="text-sm text-gray-700 dark:text-gray-300">
                      <Mail className="w-4 h-4 inline mr-2" />
                      Send via Email ({payslipData.totalEmployees} employees)
                    </Label>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="sms"
                      checked={distributionOptions.sms}
                      onCheckedChange={(checked) => setDistributionOptions(prev => ({ ...prev, sms: checked as boolean }))}
                      className="w-4 h-4"
                    />
                    <Label htmlFor="sms" className="text-sm text-gray-700 dark:text-gray-300">
                      <MessageSquare className="w-4 h-4 inline mr-2" />
                      Send via SMS ({payslipData.totalEmployees} employees)
                    </Label>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="whatsapp"
                      checked={distributionOptions.whatsapp}
                      onCheckedChange={(checked) => setDistributionOptions(prev => ({ ...prev, whatsapp: checked as boolean }))}
                      className="w-4 h-4"
                    />
                    <Label htmlFor="whatsapp" className="text-sm text-gray-700 dark:text-gray-300">
                      <Smartphone className="w-4 h-4 inline mr-2" />
                      Send via WhatsApp ({payslipData.totalEmployees} employees)
                    </Label>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="pdfDownload"
                      checked={distributionOptions.pdfDownload}
                      onCheckedChange={(checked) => setDistributionOptions(prev => ({ ...prev, pdfDownload: checked as boolean }))}
                      className="w-4 h-4"
                    />
                    <Label htmlFor="pdfDownload" className="text-sm text-gray-700 dark:text-gray-300">
                      <Download className="w-4 h-4 inline mr-2" />
                      Generate PDF for Download ({payslipData.totalEmployees} employees)
                    </Label>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="print"
                      checked={distributionOptions.print}
                      onCheckedChange={(checked) => setDistributionOptions(prev => ({ ...prev, print: checked as boolean }))}
                      className="w-4 h-4"
                    />
                    <Label htmlFor="print" className="text-sm text-gray-700 dark:text-gray-300">
                      <Printer className="w-4 h-4 inline mr-2" />
                      Print Physical Copies ({payslipData.totalEmployees} employees)
                    </Label>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Payslip Templates */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📋 Payslip Templates
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Configure payslip template and formatting options
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Template</Label>
                  <Select value={template} onValueChange={setTemplate}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select template" />
                    </SelectTrigger>
                    <SelectContent>
                      {templates.map((templateOption) => (
                        <SelectItem key={templateOption} value={templateOption}>
                          {templateOption}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Language</Label>
                  <Select value={language} onValueChange={setLanguage}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select language" />
                    </SelectTrigger>
                    <SelectContent>
                      {languages.map((lang) => (
                        <SelectItem key={lang} value={lang}>
                          {lang}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Format</Label>
                  <Select value={format} onValueChange={setFormat}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select format" />
                    </SelectTrigger>
                    <SelectContent>
                      {formats.map((formatOption) => (
                        <SelectItem key={formatOption} value={formatOption}>
                          {formatOption}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Branding</Label>
                  <Select value={branding} onValueChange={setBranding}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select branding" />
                    </SelectTrigger>
                    <SelectContent>
                      {brandingOptions.map((brand) => (
                        <SelectItem key={brand} value={brand}>
                          {brand}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Distribution Actions */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🚀 Distribution Actions
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Execute payslip distribution operations
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4">
                <Button 
                  onClick={handleSendAll}
                  disabled={loading}
                  className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Send className="w-4 h-4 mr-2" />
                  {loading ? 'Sending...' : 'Send All'}
                </Button>
                <Button 
                  onClick={handleSendSMS}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <MessageSquare className="w-4 h-4 mr-2" />
                  Send SMS
                </Button>
                <Button 
                  onClick={handleDownloadAll}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download All
                </Button>
                <Button 
                  onClick={handlePrintAll}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Printer className="w-4 h-4 mr-2" />
                  Print All
                </Button>
                <Button 
                  onClick={handleSettings}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Settings className="w-4 h-4 mr-2" />
                  Settings
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  )
}

'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { ArrowLeft, Receipt, Calculator, Download } from 'lucide-react'

export default function GSTManagementPage() {
  const router = useRouter()
  const [gstData, setGstData] = useState({
    gstin: '',
    period: '',
    sales: '',
    purchases: '',
    outputTax: '',
    inputTax: '',
    netTax: ''
  })

  const handleBack = () => {
    router.back()
  }

  const handleCalculate = () => {
    const sales = parseFloat(gstData.sales) || 0
    const purchases = parseFloat(gstData.purchases) || 0
    const outputTax = sales * 0.18 // 18% GST
    const inputTax = purchases * 0.18
    const netTax = outputTax - inputTax

    setGstData({
      ...gstData,
      outputTax: outputTax.toFixed(2),
      inputTax: inputTax.toFixed(2),
      netTax: netTax.toFixed(2)
    })
  }

  const handleSubmit = () => {
    console.log('GST data submitted:', gstData)
    alert('GST return submitted successfully!')
  }

  const handleDownload = () => {
    console.log('Downloading GST return')
    alert('GST return downloaded!')
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              onClick={handleBack}
              className="flex items-center gap-2"
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                <Receipt className="h-8 w-8 text-green-600" />
                GST Management
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Manage GST returns and compliance
              </p>
            </div>
          </div>
        </div>

        {/* GST Form */}
        <Card className="max-w-2xl mx-auto">
          <CardHeader>
            <CardTitle>GST Return Form</CardTitle>
            <CardDescription>
              Fill in the details for GST return submission
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="gstin">GSTIN</Label>
                  <Input
                    id="gstin"
                    value={gstData.gstin}
                    onChange={(e) => setGstData({ ...gstData, gstin: e.target.value })}
                    placeholder="Enter GSTIN"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="period">Period</Label>
                  <Select value={gstData.period} onValueChange={(value) => setGstData({ ...gstData, period: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select period" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="2024-01">January 2024</SelectItem>
                      <SelectItem value="2024-02">February 2024</SelectItem>
                      <SelectItem value="2024-03">March 2024</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="sales">Total Sales</Label>
                  <Input
                    id="sales"
                    type="number"
                    value={gstData.sales}
                    onChange={(e) => setGstData({ ...gstData, sales: e.target.value })}
                    placeholder="0.00"
                    step="0.01"
                  />
                </div>
                <div>
                  <Label htmlFor="purchases">Total Purchases</Label>
                  <Input
                    id="purchases"
                    type="number"
                    value={gstData.purchases}
                    onChange={(e) => setGstData({ ...gstData, purchases: e.target.value })}
                    placeholder="0.00"
                    step="0.01"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="outputTax">Output Tax</Label>
                  <Input
                    id="outputTax"
                    value={gstData.outputTax}
                    readOnly
                    className="bg-gray-100"
                  />
                </div>
                <div>
                  <Label htmlFor="inputTax">Input Tax</Label>
                  <Input
                    id="inputTax"
                    value={gstData.inputTax}
                    readOnly
                    className="bg-gray-100"
                  />
                </div>
                <div>
                  <Label htmlFor="netTax">Net Tax</Label>
                  <Input
                    id="netTax"
                    value={gstData.netTax}
                    readOnly
                    className="bg-gray-100"
                  />
                </div>
              </div>

              <div className="flex gap-4">
                <Button type="button" onClick={handleCalculate} className="flex items-center gap-2">
                  <Calculator className="h-4 w-4" />
                  Calculate
                </Button>
                <Button type="button" onClick={handleSubmit} className="flex items-center gap-2">
                  <Receipt className="h-4 w-4" />
                  Submit Return
                </Button>
                <Button type="button" variant="outline" onClick={handleDownload} className="flex items-center gap-2">
                  <Download className="h-4 w-4" />
                  Download
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { ArrowLeft, FileText, Calculator, Download } from 'lucide-react'

export default function TDSManagementPage() {
  const router = useRouter()
  const [tdsData, setTdsData] = useState({
    pan: '',
    period: '',
    amount: '',
    tdsRate: '',
    tdsAmount: '',
    challanNumber: ''
  })

  const handleBack = () => {
    router.back()
  }

  const handleCalculate = () => {
    const amount = parseFloat(tdsData.amount) || 0
    const rate = parseFloat(tdsData.tdsRate) || 0
    const tdsAmount = (amount * rate) / 100

    setTdsData({
      ...tdsData,
      tdsAmount: tdsAmount.toFixed(2)
    })
  }

  const handleSubmit = () => {
    console.log('TDS data submitted:', tdsData)
    alert('TDS return submitted successfully!')
  }

  const handleDownload = () => {
    console.log('Downloading TDS return')
    alert('TDS return downloaded!')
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
                <FileText className="h-8 w-8 text-blue-600" />
                TDS Management
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Manage TDS returns and compliance
              </p>
            </div>
          </div>
        </div>

        {/* TDS Form */}
        <Card className="max-w-2xl mx-auto">
          <CardHeader>
            <CardTitle>TDS Return Form</CardTitle>
            <CardDescription>
              Fill in the details for TDS return submission
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="pan">PAN Number</Label>
                  <Input
                    id="pan"
                    value={tdsData.pan}
                    onChange={(e) => setTdsData({ ...tdsData, pan: e.target.value })}
                    placeholder="Enter PAN number"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="period">Period</Label>
                  <Select value={tdsData.period} onValueChange={(value) => setTdsData({ ...tdsData, period: value })}>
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
                  <Label htmlFor="amount">Amount</Label>
                  <Input
                    id="amount"
                    type="number"
                    value={tdsData.amount}
                    onChange={(e) => setTdsData({ ...tdsData, amount: e.target.value })}
                    placeholder="0.00"
                    step="0.01"
                  />
                </div>
                <div>
                  <Label htmlFor="tdsRate">TDS Rate (%)</Label>
                  <Input
                    id="tdsRate"
                    type="number"
                    value={tdsData.tdsRate}
                    onChange={(e) => setTdsData({ ...tdsData, tdsRate: e.target.value })}
                    placeholder="0.00"
                    step="0.01"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="tdsAmount">TDS Amount</Label>
                  <Input
                    id="tdsAmount"
                    value={tdsData.tdsAmount}
                    readOnly
                    className="bg-gray-100"
                  />
                </div>
                <div>
                  <Label htmlFor="challanNumber">Challan Number</Label>
                  <Input
                    id="challanNumber"
                    value={tdsData.challanNumber}
                    onChange={(e) => setTdsData({ ...tdsData, challanNumber: e.target.value })}
                    placeholder="Enter challan number"
                  />
                </div>
              </div>

              <div className="flex gap-4">
                <Button type="button" onClick={handleCalculate} className="flex items-center gap-2">
                  <Calculator className="h-4 w-4" />
                  Calculate
                </Button>
                <Button type="button" onClick={handleSubmit} className="flex items-center gap-2">
                  <FileText className="h-4 w-4" />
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

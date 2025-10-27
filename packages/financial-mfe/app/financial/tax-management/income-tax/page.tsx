'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { ArrowLeft, FileText, Calculator, Download } from 'lucide-react'

export default function IncomeTaxPage() {
  const router = useRouter()
  const [taxData, setTaxData] = useState({
    pan: '',
    assessmentYear: '',
    totalIncome: '',
    deductions: '',
    taxableIncome: '',
    taxLiability: '',
    tds: '',
    advanceTax: '',
    refund: ''
  })

  const handleBack = () => {
    router.back()
  }

  const handleCalculate = () => {
    const totalIncome = parseFloat(taxData.totalIncome) || 0
    const deductions = parseFloat(taxData.deductions) || 0
    const taxableIncome = totalIncome - deductions
    
    let taxLiability = 0
    if (taxableIncome > 1000000) {
      taxLiability = 125000 + (taxableIncome - 1000000) * 0.30
    } else if (taxableIncome > 500000) {
      taxLiability = 12500 + (taxableIncome - 500000) * 0.20
    } else if (taxableIncome > 250000) {
      taxLiability = (taxableIncome - 250000) * 0.05
    }

    const tds = parseFloat(taxData.tds) || 0
    const advanceTax = parseFloat(taxData.advanceTax) || 0
    const refund = Math.max(0, (tds + advanceTax) - taxLiability)

    setTaxData({
      ...taxData,
      taxableIncome: taxableIncome.toFixed(2),
      taxLiability: taxLiability.toFixed(2),
      refund: refund.toFixed(2)
    })
  }

  const handleSubmit = () => {
    console.log('Income tax data submitted:', taxData)
    alert('Income tax return submitted successfully!')
  }

  const handleDownload = () => {
    console.log('Downloading income tax return')
    alert('Income tax return downloaded!')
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
                <FileText className="h-8 w-8 text-indigo-600" />
                Income Tax Management
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Calculate and file income tax returns
              </p>
            </div>
          </div>
        </div>

        {/* Income Tax Form */}
        <Card className="max-w-2xl mx-auto">
          <CardHeader>
            <CardTitle>Income Tax Return Form</CardTitle>
            <CardDescription>
              Fill in the details for income tax calculation
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="pan">PAN Number</Label>
                  <Input
                    id="pan"
                    value={taxData.pan}
                    onChange={(e) => setTaxData({ ...taxData, pan: e.target.value })}
                    placeholder="Enter PAN number"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="assessmentYear">Assessment Year</Label>
                  <Select value={taxData.assessmentYear} onValueChange={(value) => setTaxData({ ...taxData, assessmentYear: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select year" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="2024-25">2024-25</SelectItem>
                      <SelectItem value="2023-24">2023-24</SelectItem>
                      <SelectItem value="2022-23">2022-23</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="totalIncome">Total Income</Label>
                  <Input
                    id="totalIncome"
                    type="number"
                    value={taxData.totalIncome}
                    onChange={(e) => setTaxData({ ...taxData, totalIncome: e.target.value })}
                    placeholder="0.00"
                    step="0.01"
                  />
                </div>
                <div>
                  <Label htmlFor="deductions">Deductions (80C, 80D, etc.)</Label>
                  <Input
                    id="deductions"
                    type="number"
                    value={taxData.deductions}
                    onChange={(e) => setTaxData({ ...taxData, deductions: e.target.value })}
                    placeholder="0.00"
                    step="0.01"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="tds">TDS Deducted</Label>
                  <Input
                    id="tds"
                    type="number"
                    value={taxData.tds}
                    onChange={(e) => setTaxData({ ...taxData, tds: e.target.value })}
                    placeholder="0.00"
                    step="0.01"
                  />
                </div>
                <div>
                  <Label htmlFor="advanceTax">Advance Tax Paid</Label>
                  <Input
                    id="advanceTax"
                    type="number"
                    value={taxData.advanceTax}
                    onChange={(e) => setTaxData({ ...taxData, advanceTax: e.target.value })}
                    placeholder="0.00"
                    step="0.01"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="taxableIncome">Taxable Income</Label>
                  <Input
                    id="taxableIncome"
                    value={taxData.taxableIncome}
                    readOnly
                    className="bg-gray-100"
                  />
                </div>
                <div>
                  <Label htmlFor="taxLiability">Tax Liability</Label>
                  <Input
                    id="taxLiability"
                    value={taxData.taxLiability}
                    readOnly
                    className="bg-gray-100"
                  />
                </div>
                <div>
                  <Label htmlFor="refund">Refund Due</Label>
                  <Input
                    id="refund"
                    value={taxData.refund}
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

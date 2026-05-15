'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { 
  ArrowLeft, 
  Save,
  DollarSign,
  Loader2,
  AlertTriangle,
  CheckCircle2,
  Calculator,
  User
} from 'lucide-react'
import { getMonthlyBreakdownFromCTC, formatSalaryDisplay } from '@/lib/ctc-calculator'
import { useEmployeesList } from '@/hooks/useEmployeesList'
import { toDeptValue } from '@/lib/dept-utils'

export default function AddSalaryPage() {
  const router = useRouter()
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null)
  const { employees, loading } = useEmployeesList(true, 100)
  
  // Form state
  const [formData, setFormData] = useState({
    employeeCode: '',
    annualCTC: '',
    baseSalary: '',
    basicSalary: '',
    hra: '',
    specialAllowance: '',
    overtime: '0',
    bonus: '0',
    incentives: '0',
    month: new Date().getMonth() + 1,
    year: new Date().getFullYear()
  })

  // Pura breakdown formula se – sirf Annual CTC daalne par auto-calculate
  const ctcBreakdown = formData.annualCTC
    ? getMonthlyBreakdownFromCTC(parseFloat(formData.annualCTC))
    : null

  // Annual CTC daalte hi pura breakdown auto-fill (formula: basic 50%, HRA 50% of basic, PF cap ₹1800, gratuity 4.81%, etc.)
  useEffect(() => {
    const numCtc = parseFloat(String(formData.annualCTC).trim())
    if (!Number.isFinite(numCtc) || numCtc <= 0) return
    const breakdown = getMonthlyBreakdownFromCTC(numCtc)
    if (!breakdown) return
    setFormData(prev => ({
      ...prev,
      baseSalary: formatSalaryDisplay(breakdown.grossMonthly, 2),
      basicSalary: formatSalaryDisplay(breakdown.basic, 2),
      hra: formatSalaryDisplay(breakdown.hra, 2),
      specialAllowance: formatSalaryDisplay(breakdown.specialAllowance, 2)
    }))
  }, [formData.annualCTC])

  const handleCalculate = () => {
    const baseSalary = parseFloat(formData.baseSalary) || 0
    const overtime = parseFloat(formData.overtime) || 0
    const bonus = parseFloat(formData.bonus) || 0
    const incentives = parseFloat(formData.incentives) || 0
    
    const totalEarnings = baseSalary + overtime + bonus + incentives
    const calculatedBasic = totalEarnings * 0.5
    const calculatedHra = totalEarnings * 0.25
    const calculatedSpecialAllowance = totalEarnings - calculatedBasic - calculatedHra

    setFormData({
      ...formData,
      basicSalary: calculatedBasic.toFixed(2),
      hra: calculatedHra.toFixed(2),
      specialAllowance: calculatedSpecialAllowance.toFixed(2)
    })
    
    setMessage({ type: 'success', text: 'Salary components calculated successfully!' })
    setTimeout(() => setMessage(null), 3000)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.employeeCode || !formData.baseSalary) {
      setMessage({ type: 'error', text: 'Please fill in all required fields' })
      setTimeout(() => setMessage(null), 3000)
      return
    }

    try {
      setSaving(true)
      setMessage(null)

      const { apiClient } = await import('@etelios/shared/lib/api-client')
      const response = await apiClient.post('/api/payroll/salary/preview', {
        employeeCode: formData.employeeCode,
        month: formData.month,
        year: formData.year,
        baseSalary: parseFloat(formData.baseSalary),
          earnings: {
            basicSalary: parseFloat(formData.basicSalary) || 0,
            hra: parseFloat(formData.hra) || 0,
            specialAllowance: parseFloat(formData.specialAllowance) || 0,
            overtime: parseFloat(formData.overtime) || 0,
            bonus: parseFloat(formData.bonus) || 0,
            incentives: parseFloat(formData.incentives) || 0
        }
      })
      const result = { success: true, data: response.data } as import('@/lib/api-utils').ApiResponse

      if (result.success) {
        setMessage({ type: 'success', text: 'Salary added successfully!' })
        setTimeout(() => {
          router.push(`/payroll/salaries/preview/edit?employeeCode=${formData.employeeCode}&month=${formData.month}&year=${formData.year}`)
        }, 2000)
      } else {
        setMessage({ type: 'error', text: result.error || 'Failed to add salary' })
        setTimeout(() => setMessage(null), 5000)
      }
    } catch (error) {
      console.error('Error adding salary:', error)
      setMessage({ type: 'error', text: 'An error occurred while adding salary' })
      setTimeout(() => setMessage(null), 5000)
    } finally {
      setSaving(false)
    }
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const totalEarnings = (parseFloat(formData.baseSalary) || 0) + 
    (parseFloat(formData.overtime) || 0) + 
    (parseFloat(formData.bonus) || 0) + 
    (parseFloat(formData.incentives) || 0)

  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto px-3 sm:px-4 md:px-6">
        {/* Header */}
        <div className="mb-6 pt-4">
          <div className="flex items-center gap-3 mb-4">
            <Link href="/payroll/salaries">
              <Button variant="ghost" size="sm" className="p-2">
                <ArrowLeft className="w-4 h-4" />
              </Button>
            </Link>
            <div className="flex-1">
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
                Add Salary
              </h1>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                Create a new salary entry for an employee
              </p>
            </div>
          </div>
        </div>

        {/* Messages */}
        {message && (
          <Card className={`mb-6 ${
            message.type === 'success' 
              ? 'bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800' 
              : 'bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800'
          }`}>
            <CardContent className="p-4">
              <div className={`flex items-center gap-2 ${
                message.type === 'success' 
                  ? 'text-green-800 dark:text-green-200' 
                  : 'text-red-800 dark:text-red-200'
              }`}>
                {message.type === 'success' ? (
                  <CheckCircle2 className="h-5 w-5" />
                ) : (
                  <AlertTriangle className="h-5 w-5" />
                )}
                <p>{message.text}</p>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Form */}
        <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
              <DollarSign className="h-5 w-5 text-blue-600" />
              Salary Details
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Employee Selection */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="md:col-span-2">
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
                    Employee <span className="text-red-500">*</span>
                  </Label>
                  <Select 
                    value={formData.employeeCode} 
                    onValueChange={(val) => setFormData({ ...formData, employeeCode: val })}
                  >
                    <SelectTrigger className="w-full border-gray-300 dark:border-gray-700">
                      <SelectValue placeholder="Select employee" />
                    </SelectTrigger>
                    <SelectContent>
                      {loading ? (
                        <SelectItem value="loading" disabled>Loading employees...</SelectItem>
                      ) : employees.length === 0 ? (
                        <SelectItem value="no-employees" disabled>No employees found</SelectItem>
                      ) : (
                        employees.map(emp => (
                          <SelectItem key={emp.code} value={emp.code}>
                            {emp.code} - {emp.name} {toDeptValue(emp.department) && `(${toDeptValue(emp.department)})`}
                          </SelectItem>
                        ))
                      )}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
                    Period
                  </Label>
                  <div className="flex gap-2">
                    <Select 
                      value={formData.month.toString()} 
                      onValueChange={(val) => setFormData({ ...formData, month: parseInt(val) })}
                    >
                      <SelectTrigger className="border-gray-300 dark:border-gray-700">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {Array.from({ length: 12 }, (_, i) => i + 1).map(month => (
                          <SelectItem key={month} value={month.toString()}>
                            {new Date(2000, month - 1).toLocaleString('default', { month: 'short' })}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <Input
                      type="number"
                      value={formData.year}
                      onChange={(e) => setFormData({ ...formData, year: parseInt(e.target.value) || new Date().getFullYear() })}
                      className="w-24 border-gray-300 dark:border-gray-600"
                      placeholder="Year"
                      min="2020"
                      max="2100"
                    />
                  </div>
                </div>
              </div>

              <div className="rounded-lg border border-orange-200 dark:border-orange-800 bg-orange-50/50 dark:bg-orange-950/20 p-4">
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
                  Annual CTC (Cost to Company)
                </Label>
                <div className="flex gap-2 items-center">
                  <span className="text-gray-600 dark:text-gray-400">₹</span>
                  <Input
                    type="number"
                    step="1"
                    value={formData.annualCTC}
                    onChange={(e) => setFormData({ ...formData, annualCTC: e.target.value })}
                    placeholder="e.g. 600000"
                    className="max-w-xs bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600"
                  />
                </div>
              </div>

              {/* Pura breakdown formula se (read-only) */}
              {ctcBreakdown && (
                <Card className="bg-gray-50 dark:bg-gray-900/50 border-gray-200 dark:border-gray-700">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base text-gray-800 dark:text-gray-200">
                      Pura breakdown (formula se auto-calculated)
                    </CardTitle>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Basic 50% of gross · HRA 50% of basic · PF 12% cap ₹1,800 · Gratuity 4.81% · ESIC if gross ≤ ₹21,000
                    </p>
                  </CardHeader>
                  <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm">
                    <div className="flex justify-between"><span className="text-gray-600 dark:text-gray-400">Gross (monthly)</span><span className="font-medium">₹{formatSalaryDisplay(ctcBreakdown.grossMonthly, 2)}</span></div>
                    <div className="flex justify-between"><span className="text-gray-600 dark:text-gray-400">Basic</span><span className="font-medium">₹{formatSalaryDisplay(ctcBreakdown.basic, 2)}</span></div>
                    <div className="flex justify-between"><span className="text-gray-600 dark:text-gray-400">HRA</span><span className="font-medium">₹{formatSalaryDisplay(ctcBreakdown.hra, 2)}</span></div>
                    <div className="flex justify-between"><span className="text-gray-600 dark:text-gray-400">Special Allowance</span><span className="font-medium">₹{formatSalaryDisplay(ctcBreakdown.specialAllowance, 2)}</span></div>
                    <div className="flex justify-between"><span className="text-gray-600 dark:text-gray-400">PF (Employee)</span><span className="font-medium">₹{formatSalaryDisplay(ctcBreakdown.epfEmployee, 2)}</span></div>
                    <div className="flex justify-between"><span className="text-gray-600 dark:text-gray-400">PF (Employer)</span><span className="font-medium">₹{formatSalaryDisplay(ctcBreakdown.epfEmployer, 2)}</span></div>
                    <div className="flex justify-between"><span className="text-gray-600 dark:text-gray-400">ESIC (Employee)</span><span className="font-medium">₹{formatSalaryDisplay(ctcBreakdown.esicEmployee, 2)}</span></div>
                    <div className="flex justify-between"><span className="text-gray-600 dark:text-gray-400">ESIC (Employer)</span><span className="font-medium">₹{formatSalaryDisplay(ctcBreakdown.esicEmployer, 2)}</span></div>
                    <div className="flex justify-between"><span className="text-gray-600 dark:text-gray-400">Gratuity</span><span className="font-medium">₹{formatSalaryDisplay(ctcBreakdown.gratuity, 2)}</span></div>
                    <div className="flex justify-between"><span className="text-gray-600 dark:text-gray-400">Employer contributions</span><span className="font-medium">₹{formatSalaryDisplay(ctcBreakdown.employerContributions, 2)}</span></div>
                    <div className="flex justify-between"><span className="text-gray-600 dark:text-gray-400">Monthly CTC</span><span className="font-medium">₹{formatSalaryDisplay(ctcBreakdown.monthlyCTC, 2)}</span></div>
                    <div className="flex justify-between"><span className="text-gray-600 dark:text-gray-400">Annual CTC</span><span className="font-medium">₹{formatSalaryDisplay(ctcBreakdown.monthlyCTC * 12, 0)}</span></div>
                    <div className="flex justify-between col-span-full pt-2 border-t border-gray-200 dark:border-gray-700"><span className="text-gray-700 dark:text-gray-300 font-medium">Net Take Home (monthly)</span><span className="font-semibold text-green-600 dark:text-green-400">₹{formatSalaryDisplay(ctcBreakdown.netTakeHome, 2)}</span></div>
                  </CardContent>
                </Card>
              )}

              {/* Base Salary (auto-filled from CTC, editable) */}
              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
                  Base Salary (monthly) <span className="text-red-500">*</span>
                </Label>
                <Input
                  type="number"
                  step="0.01"
                  value={formData.baseSalary}
                  onChange={(e) => setFormData({ ...formData, baseSalary: e.target.value })}
                  placeholder="CTC daalne par auto-bhar jayega"
                  className="bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600"
                  required
                />
              </div>

              {/* Calculate Button */}
              <div className="flex justify-end">
                <Button
                  type="button"
                  onClick={handleCalculate}
                  variant="outline"
                  className="border-gray-300 dark:border-gray-700"
                >
                  <Calculator className="h-4 w-4 mr-2" />
                  Calculate Components
                </Button>
              </div>

              {/* Salary Components */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
                    Basic Salary
                  </Label>
                  <Input
                    type="number"
                    step="0.01"
                    value={formData.basicSalary}
                    onChange={(e) => setFormData({ ...formData, basicSalary: e.target.value })}
                    className="bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600"
                  />
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
                    HRA
                  </Label>
                  <Input
                    type="number"
                    step="0.01"
                    value={formData.hra}
                    onChange={(e) => setFormData({ ...formData, hra: e.target.value })}
                    className="bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600"
                  />
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
                    Special Allowance
                  </Label>
                  <Input
                    type="number"
                    step="0.01"
                    value={formData.specialAllowance}
                    onChange={(e) => setFormData({ ...formData, specialAllowance: e.target.value })}
                    className="bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600"
                  />
                </div>
              </div>

              {/* Additional Earnings */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
                    Overtime
                  </Label>
                  <Input
                    type="number"
                    step="0.01"
                    value={formData.overtime}
                    onChange={(e) => setFormData({ ...formData, overtime: e.target.value })}
                    className="bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600"
                  />
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
                    Bonus
                  </Label>
                  <Input
                    type="number"
                    step="0.01"
                    value={formData.bonus}
                    onChange={(e) => setFormData({ ...formData, bonus: e.target.value })}
                    className="bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600"
                  />
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
                    Incentives
                  </Label>
                  <Input
                    type="number"
                    step="0.01"
                    value={formData.incentives}
                    onChange={(e) => setFormData({ ...formData, incentives: e.target.value })}
                    className="bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600"
                  />
                </div>
              </div>

              {/* Total Earnings */}
              <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                <div className="flex items-center justify-between">
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Total Earnings
                  </Label>
                  <p className="text-lg font-bold text-green-600 dark:text-green-400">
                    {formatCurrency(totalEarnings)}
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-3 pt-4 border-t border-gray-200 dark:border-gray-700">
                <Button
                  type="submit"
                  disabled={saving}
                  className="bg-blue-600 hover:bg-blue-700 text-white"
                >
                  {saving ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <Save className="h-4 w-4 mr-2" />
                      Add Salary
                    </>
                  )}
                </Button>
                <Link href="/payroll/salaries">
                  <Button
                    type="button"
                    variant="outline"
                    className="border-gray-300 dark:border-gray-700"
                  >
                    Cancel
                  </Button>
                </Link>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  )
}







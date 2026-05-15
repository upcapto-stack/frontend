'use client'

import { useState } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Label } from '@/components/ui/label'
import { 
  ArrowLeft, 
  Send, 
  Download, 
  Printer, 
  Eye,
  ChevronLeft,
  ChevronRight,
  Mail
} from 'lucide-react'
import { toDeptValue } from '@/lib/dept-utils'

export default function PayslipPreviewPage() {
  const [sendTo, setSendTo] = useState({
    employeeEmail: true,
    managerEmail: false,
    hrEmail: false
  })
  const [emailSubject, setEmailSubject] = useState('Payslip - January 2024')
  const [emailTemplate, setEmailTemplate] = useState('Standard Payslip Email')
  const [emailMessage, setEmailMessage] = useState(`Dear Rajesh Kumar,

Please find attached your payslip for January 2024.

Net Take Home: ₹41,725

If you have any queries, please contact HR.

Best Regards,
Payroll Team`)

  const payslipData = {
    employee: {
      name: 'Rajesh Kumar',
      code: 'SALES-001',
      designation: 'Sales Executive',
      department: 'Sales',
      location: 'Mumbai Central',
      bankAccount: '****1234',
      email: 'rajesh.kumar@company.com'
    },
    period: 'January 2024',
    earnings: {
      basicSalary: 22500,
      hra: 11250,
      specialAllowance: 11250,
      variablePay: 0
    },
    deductions: {
      epfEmployee: 2700,
      esicEmployee: 375,
      professionalTax: 200,
      tds: 0
    },
    attendance: {
      totalDays: 31,
      present: 28,
      leaves: 3,
      lop: 0
    },
    performance: {
      target: 200000,
      actual: 180000,
      achievement: 90,
      status: 'GOOD'
    },
    netTakeHome: 41725
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const totalEarnings = 
    payslipData.earnings.basicSalary +
    payslipData.earnings.hra +
    payslipData.earnings.specialAllowance +
    payslipData.earnings.variablePay

  const totalDeductions = 
    payslipData.deductions.epfEmployee +
    payslipData.deductions.esicEmployee +
    payslipData.deductions.professionalTax +
    payslipData.deductions.tds

  const handlePrint = () => {
    window.print()
  }

  return (
    <AppLayout>
      <div className="w-full max-w-7xl mx-auto px-3 sm:px-4 md:px-6">
        {/* Header */}
        <div className="mb-6 pt-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-4">
            <div className="flex items-center gap-3">
              <Link href="/payroll/payslips">
                <Button variant="outline" size="sm" className="border-gray-300 dark:border-gray-700">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back
                </Button>
              </Link>
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
                  Payslip Preview
                </h1>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  Preview and send employee payslip
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <Link href="/payroll/payslips/send">
                <Button className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white">
                  <Send className="h-4 w-4 mr-2" />
                  Send
                </Button>
              </Link>
              <Button 
                variant="outline" 
                className="w-full sm:w-auto border-gray-300 dark:border-gray-700"
                onClick={() => alert('Download functionality will be implemented here')}
              >
                <Download className="h-4 w-4 mr-2" />
                Download
              </Button>
              <Button 
                variant="outline" 
                className="w-full sm:w-auto border-gray-300 dark:border-gray-700"
                onClick={handlePrint}
              >
                <Printer className="h-4 w-4 mr-2" />
                Print
              </Button>
            </div>
          </div>
        </div>

        {/* Payslip Document Preview */}
        <Card className="mb-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">
              📄 Payslip - {payslipData.period}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-white border-2 border-gray-300 dark:border-gray-600 p-6 sm:p-8 rounded-lg shadow-lg max-w-3xl mx-auto">
              {/* Company Header */}
              <div className="text-center mb-6">
                <div className="h-16 w-48 bg-blue-600 rounded mx-auto mb-4 flex items-center justify-center">
                  <span className="text-white font-bold text-xl">[COMPANY LOGO]</span>
                </div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">COMPANY NAME</h2>
                <p className="text-sm text-gray-600 dark:text-gray-400">Company Address</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">City, State - Pin Code</p>
              </div>

              <div className="border-t-2 border-b-2 border-gray-300 dark:border-gray-600 py-4 my-6">
                <h3 className="text-center text-xl font-bold text-gray-900 dark:text-white">
                  PAYSLIP
                </h3>
                <p className="text-center text-sm text-gray-600 dark:text-gray-400">
                  For the period: {payslipData.period}
                </p>
              </div>

              {/* Employee Information */}
              <div className="mb-6">
                <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Employee Information:</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                  <div>
                    <span className="text-gray-600 dark:text-gray-400">Name:</span>
                    <span className="ml-2 font-medium text-gray-900 dark:text-white">
                      {payslipData.employee.name}
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-600 dark:text-gray-400">Employee ID:</span>
                    <span className="ml-2 font-medium text-gray-900 dark:text-white">
                      {payslipData.employee.code}
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-600 dark:text-gray-400">Designation:</span>
                    <span className="ml-2 font-medium text-gray-900 dark:text-white">
                      {payslipData.employee.designation}
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-600 dark:text-gray-400">Department:</span>
                    <span className="ml-2 font-medium text-gray-900 dark:text-white">
                      {toDeptValue(payslipData.employee.department)}
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-600 dark:text-gray-400">Location:</span>
                    <span className="ml-2 font-medium text-gray-900 dark:text-white">
                      {payslipData.employee.location}
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-600 dark:text-gray-400">Bank A/c:</span>
                    <span className="ml-2 font-medium text-gray-900 dark:text-white">
                      {payslipData.employee.bankAccount}
                    </span>
                  </div>
                </div>
              </div>

              <div className="border-t-2 border-b-2 border-gray-300 dark:border-gray-600 py-4 my-6"></div>

              {/* Earnings */}
              <div className="mb-6">
                <h4 className="font-semibold text-gray-900 dark:text-white mb-3">EARNINGS</h4>
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-300 dark:border-gray-600">
                      <th className="text-left py-2 text-sm font-medium text-gray-900 dark:text-white">
                        Description
                      </th>
                      <th className="text-right py-2 text-sm font-medium text-gray-900 dark:text-white">
                        Amount (₹)
                      </th>
                    </tr>
                  </thead>
                  <tbody className="text-sm">
                    <tr className="border-b border-gray-200 dark:border-gray-700">
                      <td className="py-2 text-gray-700 dark:text-gray-300">Basic Salary</td>
                      <td className="text-right py-2 font-medium text-gray-900 dark:text-white">
                        {payslipData.earnings.basicSalary.toLocaleString('en-IN')}
                      </td>
                    </tr>
                    <tr className="border-b border-gray-200 dark:border-gray-700">
                      <td className="py-2 text-gray-700 dark:text-gray-300">HRA</td>
                      <td className="text-right py-2 font-medium text-gray-900 dark:text-white">
                        {payslipData.earnings.hra.toLocaleString('en-IN')}
                      </td>
                    </tr>
                    <tr className="border-b border-gray-200 dark:border-gray-700">
                      <td className="py-2 text-gray-700 dark:text-gray-300">Special Allowance</td>
                      <td className="text-right py-2 font-medium text-gray-900 dark:text-white">
                        {payslipData.earnings.specialAllowance.toLocaleString('en-IN')}
                      </td>
                    </tr>
                    <tr className="border-b border-gray-200 dark:border-gray-700">
                      <td className="py-2 text-gray-700 dark:text-gray-300">Variable Pay</td>
                      <td className="text-right py-2 font-medium text-gray-900 dark:text-white">
                        {payslipData.earnings.variablePay.toLocaleString('en-IN')}
                      </td>
                    </tr>
                    <tr className="border-t-2 border-gray-300 dark:border-gray-600">
                      <td className="py-2 font-semibold text-gray-900 dark:text-white">Gross Salary</td>
                      <td className="text-right py-2 font-bold text-gray-900 dark:text-white">
                        {totalEarnings.toLocaleString('en-IN')}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Deductions */}
              <div className="mb-6">
                <h4 className="font-semibold text-gray-900 dark:text-white mb-3">DEDUCTIONS</h4>
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-300 dark:border-gray-600">
                      <th className="text-left py-2 text-sm font-medium text-gray-900 dark:text-white">
                        Description
                      </th>
                      <th className="text-right py-2 text-sm font-medium text-gray-900 dark:text-white">
                        Amount (₹)
                      </th>
                    </tr>
                  </thead>
                  <tbody className="text-sm">
                    <tr className="border-b border-gray-200 dark:border-gray-700">
                      <td className="py-2 text-gray-700 dark:text-gray-300">EPF (Employee)</td>
                      <td className="text-right py-2 font-medium text-gray-900 dark:text-white">
                        {payslipData.deductions.epfEmployee.toLocaleString('en-IN')}
                      </td>
                    </tr>
                    <tr className="border-b border-gray-200 dark:border-gray-700">
                      <td className="py-2 text-gray-700 dark:text-gray-300">ESIC (Employee)</td>
                      <td className="text-right py-2 font-medium text-gray-900 dark:text-white">
                        {payslipData.deductions.esicEmployee.toLocaleString('en-IN')}
                      </td>
                    </tr>
                    <tr className="border-b border-gray-200 dark:border-gray-700">
                      <td className="py-2 text-gray-700 dark:text-gray-300">Professional Tax</td>
                      <td className="text-right py-2 font-medium text-gray-900 dark:text-white">
                        {payslipData.deductions.professionalTax.toLocaleString('en-IN')}
                      </td>
                    </tr>
                    <tr className="border-b border-gray-200 dark:border-gray-700">
                      <td className="py-2 text-gray-700 dark:text-gray-300">TDS</td>
                      <td className="text-right py-2 font-medium text-gray-900 dark:text-white">
                        {payslipData.deductions.tds.toLocaleString('en-IN')}
                      </td>
                    </tr>
                    <tr className="border-t-2 border-gray-300 dark:border-gray-600">
                      <td className="py-2 font-semibold text-gray-900 dark:text-white">Total Deductions</td>
                      <td className="text-right py-2 font-bold text-red-600 dark:text-red-400">
                        {totalDeductions.toLocaleString('en-IN')}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="border-t-2 border-b-2 border-gray-300 dark:border-gray-600 py-4 my-6">
                <div className="text-center">
                  <p className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                    NET TAKE HOME
                  </p>
                  <p className="text-3xl font-bold text-green-600 dark:text-green-400">
                    {formatCurrency(payslipData.netTakeHome)}
                  </p>
                </div>
              </div>

              {/* Attendance Summary */}
              <div className="mb-4 text-sm">
                <p className="font-medium text-gray-900 dark:text-white mb-2">
                  Attendance Summary:
                </p>
                <p className="text-gray-700 dark:text-gray-300">
                  Total Days: {payslipData.attendance.totalDays} | Present: {payslipData.attendance.present} | Leaves: {payslipData.attendance.leaves} | LOP: {payslipData.attendance.lop}
                </p>
              </div>

              {/* Performance Summary */}
              <div className="mb-4 text-sm">
                <p className="font-medium text-gray-900 dark:text-white mb-2">
                  Performance Summary (Sales):
                </p>
                <p className="text-gray-700 dark:text-gray-300">
                  Target: {formatCurrency(payslipData.performance.target)} | Actual: {formatCurrency(payslipData.performance.actual)} | Achievement: {payslipData.performance.achievement}%
                </p>
                <p className="text-gray-700 dark:text-gray-300 mt-1">
                  Status: {payslipData.performance.status}
                </p>
              </div>

              {/* QR Code */}
              <div className="mb-4 text-center">
                <div className="h-24 w-24 bg-gray-200 dark:bg-gray-700 rounded mx-auto flex items-center justify-center">
                  <span className="text-xs text-gray-600 dark:text-gray-400">[QR CODE]</span>
                </div>
              </div>

              {/* Footer */}
              <div className="mt-6 pt-4 border-t border-gray-300 dark:border-gray-600 text-xs text-gray-600 dark:text-gray-400 text-center">
                <p className="mb-2">This is a system generated payslip and does not require signature.</p>
                <p className="mb-4">Generated on: 31/01/2024 10:30 AM</p>
                <div className="h-12 border-b border-gray-300 dark:border-gray-600 mb-2"></div>
                <p>Authorized Signatory</p>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between mt-6">
              <Link href="/payroll/payslips">
                <Button variant="outline" className="border-gray-300 dark:border-gray-700">
                  <ChevronLeft className="h-4 w-4 mr-2" />
                  Previous Payslip
                </Button>
              </Link>
              <Link href="/payroll/payslips">
                <Button variant="outline" className="border-gray-300 dark:border-gray-700">
                  Next Payslip
                  <ChevronRight className="h-4 w-4 ml-2" />
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        {/* Send Payslip Options */}
        <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
              <Mail className="h-5 w-5 text-blue-600" />
              Send Payslip
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3 block">
                Send To:
              </Label>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="employeeEmail"
                    checked={sendTo.employeeEmail}
                    onCheckedChange={(checked) => setSendTo({ ...sendTo, employeeEmail: !!checked })}
                    className="border-gray-300 dark:border-gray-600"
                  />
                  <Label htmlFor="employeeEmail" className="cursor-pointer text-sm">
                    ☑ Employee Email ({payslipData.employee.email})
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="managerEmail"
                    checked={sendTo.managerEmail}
                    onCheckedChange={(checked) => setSendTo({ ...sendTo, managerEmail: !!checked })}
                    className="border-gray-300 dark:border-gray-600"
                  />
                  <Label htmlFor="managerEmail" className="cursor-pointer text-sm">
                    ☐ Manager Email (john.smith@company.com)
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="hrEmail"
                    checked={sendTo.hrEmail}
                    onCheckedChange={(checked) => setSendTo({ ...sendTo, hrEmail: !!checked })}
                    className="border-gray-300 dark:border-gray-600"
                  />
                  <Label htmlFor="hrEmail" className="cursor-pointer text-sm">
                    ☐ HR Email (hr@company.com)
                  </Label>
                </div>
              </div>
            </div>

            <div>
              <Label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
                Email Subject:
              </Label>
              <Input
                value={emailSubject}
                onChange={(e) => setEmailSubject(e.target.value)}
                className="border-gray-300 dark:border-gray-700"
              />
            </div>

            <div>
              <Label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
                Email Template:
              </Label>
              <Select value={emailTemplate} onValueChange={setEmailTemplate}>
                <SelectTrigger className="w-full border-gray-300 dark:border-gray-700">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Standard Payslip Email">Standard Payslip Email</SelectItem>
                  <SelectItem value="Detailed Payslip Email">Detailed Payslip Email</SelectItem>
                  <SelectItem value="Simple Payslip Email">Simple Payslip Email</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
                Message:
              </Label>
              <Textarea
                value={emailMessage}
                onChange={(e) => setEmailMessage(e.target.value)}
                rows={8}
                className="border-gray-300 dark:border-gray-700 font-mono text-sm"
              />
            </div>

            <div className="flex flex-wrap gap-3 pt-4">
              <Link href="/payroll/payslips/email-preview">
                <Button variant="outline" className="border-gray-300 dark:border-gray-700">
                  <Eye className="h-4 w-4 mr-2" />
                  Preview Email
                </Button>
              </Link>
              <Link href="/payroll/payslips/send">
                <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                  <Send className="h-4 w-4 mr-2" />
                  Send
                </Button>
              </Link>
              <Button 
                variant="outline" 
                className="border-green-300 dark:border-green-700 text-green-600 dark:text-green-400"
                onClick={() => alert('Send & Mark Sent functionality will be implemented here')}
              >
                <Send className="h-4 w-4 mr-2" />
                Send & Mark Sent
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  )
}







import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { month, year, payrollDate, employees } = body
    
    // Mock payroll processing
    const processingResult = {
      id: Date.now().toString(),
      month,
      year,
      payrollDate,
      totalEmployees: employees?.length || 150,
      processedEmployees: employees?.length || 150,
      status: 'Processing',
      startedAt: new Date().toISOString(),
      estimatedCompletion: new Date(Date.now() + 30 * 60 * 1000).toISOString(), // 30 minutes from now
      steps: [
        { step: 1, name: 'Attendance Data Import', status: 'completed', progress: 100 },
        { step: 2, name: 'Salary Components Calculation', status: 'completed', progress: 100 },
        { step: 3, name: 'Performance Adjustments', status: 'completed', progress: 100 },
        { step: 4, name: 'Statutory Deductions', status: 'completed', progress: 100 },
        { step: 5, name: 'Net Salary Calculation', status: 'in-progress', progress: 80 },
        { step: 6, name: 'Payslip Generation', status: 'pending', progress: 0 },
        { step: 7, name: 'Financial Integration', status: 'pending', progress: 0 },
        { step: 8, name: 'Email Distribution', status: 'pending', progress: 0 }
      ],
      summary: {
        totalGrossSalary: 4500000,
        totalDeductions: 350000,
        netPayroll: 4150000,
        employerContributions: 450000,
        totalCTC: 4950000
      },
      errors: [
        '3 employees have missing attendance data',
        '2 employees have salary revision pending approval',
        '1 employee has invalid bank account details'
      ]
    }

    return NextResponse.json({
      success: true,
      data: processingResult,
      message: 'Payroll processing started successfully'
    })
  } catch (error) {
    console.error('Error starting payroll processing:', error)
    return NextResponse.json(
      { success: false, message: 'Failed to start payroll processing' },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const month = searchParams.get('month')
    const year = searchParams.get('year')
    
    // Mock payroll processing status
    const processingStatus = {
      id: 'processing-001',
      month: month || 'January',
      year: year || '2024',
      status: 'In Progress',
      progress: 75,
      currentStep: 5,
      startedAt: new Date(Date.now() - 15 * 60 * 1000).toISOString(), // 15 minutes ago
      estimatedCompletion: new Date(Date.now() + 15 * 60 * 1000).toISOString(), // 15 minutes from now
      steps: [
        { step: 1, name: 'Attendance Data Import', status: 'completed', progress: 100, duration: '2 minutes', records: '150/150 employees' },
        { step: 2, name: 'Salary Components Calculation', status: 'completed', progress: 100, duration: '5 minutes', records: '150/150 employees' },
        { step: 3, name: 'Performance Adjustments', status: 'completed', progress: 100, duration: '3 minutes', records: '45/45 sales staff' },
        { step: 4, name: 'Statutory Deductions', status: 'completed', progress: 100, duration: '4 minutes', records: '150/150 employees' },
        { step: 5, name: 'Net Salary Calculation', status: 'in-progress', progress: 80, duration: '2 minutes', records: '120/150 employees' },
        { step: 6, name: 'Payslip Generation', status: 'pending', progress: 0, duration: '5 minutes', records: '0/150 employees' },
        { step: 7, name: 'Financial Integration', status: 'pending', progress: 0, duration: '3 minutes', records: '0/150 employees' },
        { step: 8, name: 'Email Distribution', status: 'pending', progress: 0, duration: '2 minutes', records: '0/150 employees' }
      ],
      summary: {
        totalGrossSalary: 4500000,
        totalDeductions: 350000,
        netPayroll: 4150000,
        employerContributions: 450000,
        totalCTC: 4950000
      },
      errors: [
        '3 employees have missing attendance data',
        '2 employees have salary revision pending approval',
        '1 employee has invalid bank account details'
      ]
    }

    return NextResponse.json({
      success: true,
      data: processingStatus,
      message: 'Payroll processing status retrieved successfully'
    })
  } catch (error) {
    console.error('Error fetching payroll processing status:', error)
    return NextResponse.json(
      { success: false, message: 'Failed to fetch payroll processing status' },
      { status: 500 }
    )
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const { action, processingId } = body
    
    // Mock payroll processing control actions
    let result
    
    switch (action) {
      case 'pause':
        result = { status: 'Paused', message: 'Payroll processing paused successfully' }
        break
      case 'resume':
        result = { status: 'Resumed', message: 'Payroll processing resumed successfully' }
        break
      case 'retry':
        result = { status: 'Retrying', message: 'Retrying failed steps' }
        break
      case 'cancel':
        result = { status: 'Cancelled', message: 'Payroll processing cancelled successfully' }
        break
      default:
        result = { status: 'Unknown', message: 'Unknown action' }
    }

    return NextResponse.json({
      success: true,
      data: result,
      message: result.message
    })
  } catch (error) {
    console.error('Error controlling payroll processing:', error)
    return NextResponse.json(
      { success: false, message: 'Failed to control payroll processing' },
      { status: 500 }
    )
  }
}

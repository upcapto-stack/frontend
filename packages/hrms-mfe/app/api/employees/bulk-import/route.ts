import { NextRequest, NextResponse } from 'next/server'
import { safeFetch } from '@/lib/api-utils'

// POST /api/employees/bulk-import - Upload and validate bulk import file
export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const file = formData.get('file') as File
    
    if (!file) {
      return NextResponse.json(
        { success: false, error: 'No file uploaded' },
        { status: 400 }
      )
    }

    // Read file content
    const fileContent = await file.text()
    
    // Parse CSV (simplified - in production use proper library like xlsx)
    const lines = fileContent.split('\n').filter(line => line.trim())
    if (lines.length < 2) {
      return NextResponse.json(
        { success: false, error: 'File must contain at least a header row and one data row' },
        { status: 400 }
      )
    }

    const headers = lines[0].split(',').map(h => h.trim().toLowerCase().replace(/\s+/g, ''))
    const records: any[] = []
    const errors: string[] = []
    let validCount = 0
    let invalidCount = 0
    let warningCount = 0

    for (let i = 1; i < lines.length; i++) {
      if (!lines[i].trim()) continue
      
      const values = lines[i].split(',').map(v => v.trim())
      const record: any = {}
      
      headers.forEach((header, index) => {
        record[header] = values[index] || ''
      })

      // Map common column names
      const mappedRecord = {
        employeeId: record.employeeid || record.employee_id || record.empcode || '',
        firstName: record.firstname || record.first_name || record.fname || '',
        lastName: record.lastname || record.last_name || record.lname || '',
        name: record.name || `${record.firstname || ''} ${record.lastname || ''}`.trim(),
        email: record.email || record.emailaddress || '',
        phone: record.phone || record.phonenumber || record.mobile || '',
        department: record.department || record.dept || '',
        store: record.store || record.storeid || record.store_id || '',
        designation: record.designation || record.jobtitle || record.position || '',
        doj: record.dateofjoining || record.doj || record.joiningdate || '',
        reportingManager: record.reportingmanager || record.manager || record.supervisor || ''
      }

      const recordErrors: string[] = []
      const recordWarnings: string[] = []

      // Validation
      if (!mappedRecord.name || mappedRecord.name.length < 2) {
        recordErrors.push('Name is required and must be at least 2 characters')
      }
      if (!mappedRecord.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mappedRecord.email)) {
        recordErrors.push('Valid email is required')
      }
      if (!mappedRecord.phone || mappedRecord.phone.length < 10) {
        recordErrors.push('Valid phone number is required')
      }
      if (!mappedRecord.department) {
        recordErrors.push('Department is required')
      }
      if (!mappedRecord.store) {
        recordWarnings.push('Store not specified')
      }

      const status = recordErrors.length > 0 ? 'Error' : (recordWarnings.length > 0 ? 'Warning' : 'Valid')
      
      if (status === 'Valid') {
        validCount++
      } else if (status === 'Error') {
        invalidCount++
        errors.push(`Row ${i + 1}: ${recordErrors.join(', ')}`)
      } else {
        warningCount++
      }

      records.push({
        id: `row-${i}`,
        ...mappedRecord,
        status,
        errors: recordErrors.length > 0 ? recordErrors : undefined,
        warnings: recordWarnings.length > 0 ? recordWarnings : undefined
      })
    }

    // Try to validate via backend API
    try {
      const result = await safeFetch('/api/hr/employees/bulk-import/validate', {
        method: 'POST',
        body: JSON.stringify({ records })
      })

      if (result.success) {
        return NextResponse.json({
          success: true,
          data: {
            validation: {
              validRecords: result.data.validRecords || validCount,
              invalidRecords: result.data.invalidRecords || invalidCount,
              warnings: result.data.warnings || warningCount,
              errors: result.data.errors || errors
            },
            preview: result.data.preview || records,
            validRecords: validCount,
            invalidRecords: invalidCount,
            warnings: warningCount
          }
        })
      }
    } catch (error) {
      console.log('Backend API not available, using local validation')
    }

    return NextResponse.json({
      success: true,
      data: {
        validation: {
          validRecords: validCount,
          invalidRecords: invalidCount,
          warnings: warningCount,
          errors
        },
        preview: records,
        validRecords: validCount,
        invalidRecords: invalidCount,
        warnings: warningCount
      }
    })
  } catch (error) {
    console.error('Error processing bulk import:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to process file' },
      { status: 500 }
    )
  }
}




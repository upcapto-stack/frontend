import { NextRequest, NextResponse } from 'next/server'
// NO MOCK DATA - Real backend API only
import { safeFetch } from '@/lib/api-utils'

// Helper function to parse CSV with proper handling of quoted fields
function parseCSVLine(line: string): string[] {
  const result: string[] = []
  let current = ''
  let inQuotes = false
  
  for (let i = 0; i < line.length; i++) {
    const char = line[i]
    const nextChar = line[i + 1]
    
    if (char === '"') {
      if (inQuotes && nextChar === '"') {
        // Escaped quote
        current += '"'
        i++ // Skip next quote
      } else {
        // Toggle quote state
        inQuotes = !inQuotes
      }
    } else if (char === ',' && !inQuotes) {
      // Field separator
      result.push(current.trim())
      current = ''
    } else {
      current += char
    }
  }
  
  // Add last field
  result.push(current.trim())
  return result
}

// Helper function to parse CSV content
function parseCSV(content: string): { headers: string[], rows: string[][] } {
  // Handle different line endings (Windows \r\n, Unix \n, Mac \r)
  const normalized = content.replace(/\r\n/g, '\n').replace(/\r/g, '\n')
  const lines = normalized.split('\n').filter(line => line.trim())
  
  if (lines.length < 2) {
    throw new Error('File must contain at least a header row and one data row')
  }
  
  const headers = parseCSVLine(lines[0])
  const rows: string[][] = []
  
  for (let i = 1; i < lines.length; i++) {
    if (lines[i].trim()) {
      rows.push(parseCSVLine(lines[i]))
    }
  }
  
  return { headers, rows }
}

// POST /api/hr/employees/bulk-import - Upload and validate bulk import file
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

    const fileName = file.name.toLowerCase()
    const isExcel = fileName.endsWith('.xlsx') || fileName.endsWith('.xls')
    const isCSV = fileName.endsWith('.csv')

    if (!isExcel && !isCSV) {
      return NextResponse.json(
        { success: false, error: 'Invalid file type. Please upload CSV or Excel (.xlsx, .xls) file' },
        { status: 400 }
      )
    }

    let headers: string[] = []
    let rows: string[][] = []

    if (isExcel) {
      // For Excel files, we need to inform user to convert to CSV first
      // OR use a library like xlsx (but that requires adding dependency)
      return NextResponse.json(
        { 
          success: false, 
          error: 'Excel files (.xlsx, .xls) are not directly supported. Please save your Excel file as CSV and upload again, or use the CSV format.',
          suggestion: 'To convert: In Excel, go to File > Save As > Choose CSV (Comma delimited) format'
        },
        { status: 400 }
      )
    }

    // Read CSV file content
    const fileContent = await file.text()
    
    try {
      const parsed = parseCSV(fileContent)
      headers = parsed.headers
      rows = parsed.rows
    } catch (parseError) {
      console.error('CSV parsing error:', parseError)
      return NextResponse.json(
        { 
          success: false, 
          error: 'Failed to parse CSV file',
          message: parseError instanceof Error ? parseError.message : 'Invalid CSV format. Please check your file format.'
        },
        { status: 400 }
      )
    }

    if (rows.length === 0) {
      return NextResponse.json(
        { success: false, error: 'File contains no data rows' },
        { status: 400 }
      )
    }

    // Normalize headers (lowercase, remove spaces)
    const normalizedHeaders = headers.map(h => h.trim().toLowerCase().replace(/\s+/g, ''))
    console.log('📋 Detected CSV headers:', normalizedHeaders)
    console.log('📋 Original headers:', headers)
    const records: any[] = []
    const errors: string[] = []
    let validCount = 0
    let invalidCount = 0
    let warningCount = 0

    for (let i = 0; i < rows.length; i++) {
      const values = rows[i]
      
      // Skip if row has no values or fewer columns than headers
      if (!values || values.length === 0) continue
      
      // Create record object from normalized headers
      const record: any = {}
      normalizedHeaders.forEach((header, index) => {
        record[header] = (values[index] || '').trim()
      })
      
      // Also store original header names for debugging
      headers.forEach((originalHeader, index) => {
        const normalized = originalHeader.trim().toLowerCase().replace(/\s+/g, '')
        if (!record[normalized] && values[index]) {
          record[normalized] = values[index].trim()
        }
      })

      // Map common column names
      // Handle name field - check multiple variations
      const fullName = record.name || 
                      record.fullname || 
                      record.employeename || 
                      record.full_name || 
                      record.employee_name || 
                      record.empname ||
                      record.emp_name ||
                      ''
      
      // Combine firstName and lastName if full name not found
      const firstName = record.firstname || record.first_name || record.fname || ''
      const lastName = record.lastname || record.last_name || record.lname || ''
      const combinedName = firstName && lastName 
        ? `${firstName} ${lastName}`.trim()
        : (firstName || lastName || '')
      
      const finalName = fullName || combinedName
      
      // Debug logging for first row to help identify column mapping issues
      if (i === 0) {
        console.log('🔍 First row mapping:', {
          rowNumber: i + 2, // +2 because header is row 1, first data is row 2
          rawValues: values,
          rawRecord: record,
          detectedHeaders: normalizedHeaders,
          originalHeaders: headers,
          fullName,
          firstName,
          lastName,
          combinedName,
          finalName
        })
      }
      
      const mappedRecord = {
        employeeId: record.employeeid || record.employee_id || record.empcode || record.emp_id || '',
        firstName: firstName,
        lastName: lastName,
        name: finalName,
        email: record.email || record.emailaddress || record.email_address || '',
        phone: record.phone || record.phonenumber || record.mobile || record.phone_number || record.contact || '',
        department: record.department || record.dept || record.departmentname || '',
        store: record.store || record.storeid || record.store_id || record.storename || '',
        designation: record.designation || record.jobtitle || record.position || record.role || '',
        doj: record.dateofjoining || record.doj || record.joiningdate || record.joining_date || record.date_of_joining || '',
        reportingManager: record.reportingmanager || record.manager || record.supervisor || record.reporting_manager || ''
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
        errors.push(`Row ${i + 2}: ${recordErrors.join(', ')}`) // +2 because header is row 1
      } else {
        warningCount++
      }

      records.push({
        id: `row-${i + 2}`, // +2 because header is row 1
        rowNumber: i + 2,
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
      // Backend validation not available, use local validation results
      console.warn('Backend validation not available, using local validation:', error)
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
      { success: false, error: 'Failed to process file', message: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    )
  }
}


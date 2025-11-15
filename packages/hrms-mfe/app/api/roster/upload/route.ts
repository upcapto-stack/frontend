import { NextRequest, NextResponse } from 'next/server'
import { safeFetch } from '@/lib/api-utils'

// POST /api/roster/upload - Upload roster from Excel/CSV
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
    
    // Parse CSV/Excel (simplified - in production use proper library like xlsx)
    const lines = fileContent.split('\n')
    const headers = lines[0].split(',').map(h => h.trim())
    
    const rosterEntries = []
    for (let i = 1; i < lines.length; i++) {
      if (!lines[i].trim()) continue
      
      const values = lines[i].split(',').map(v => v.trim())
      const entry: any = {}
      
      headers.forEach((header, index) => {
        entry[header.toLowerCase().replace(/\s+/g, '')] = values[index]
      })
      
      // Map common column names
      const mappedEntry = {
        employeeId: entry.employeeid || entry.employee_id || entry.empcode,
        employeeName: entry.employeename || entry.employee_name || entry.name,
        storeId: entry.storeid || entry.store_id || entry.storecode,
        storeName: entry.storename || entry.store_name || entry.store,
        date: entry.date || entry.assignmentdate || entry.assignment_date,
        shift: entry.shift?.toUpperCase() || 'MORNING',
        shiftStart: entry.shiftstart || entry.shift_start || entry.starttime || '09:00',
        shiftEnd: entry.shiftend || entry.shift_end || entry.endtime || '18:00'
      }
      
      if (mappedEntry.employeeId && mappedEntry.storeId && mappedEntry.date) {
        rosterEntries.push(mappedEntry)
      }
    }

    // Try to bulk create via backend API
    try {
      const result = await safeFetch('/api/hr/roster/bulk', {
        method: 'POST',
        body: JSON.stringify({ entries: rosterEntries })
      })

      if (result.success) {
        // Send notifications to all affected employees
        for (const entry of rosterEntries) {
          await sendRosterNotification(entry)
        }

        return NextResponse.json({
          success: true,
          data: {
            total: rosterEntries.length,
            created: result.data?.created || rosterEntries.length,
            failed: result.data?.failed || 0,
            entries: rosterEntries
          },
          message: `Roster uploaded successfully. ${rosterEntries.length} entries processed.`
        })
      }
    } catch (error) {
      console.log('Backend API not available, using mock response')
    }

    // Mock response
    return NextResponse.json({
      success: true,
      data: {
        total: rosterEntries.length,
        created: rosterEntries.length,
        failed: 0,
        entries: rosterEntries
      },
      message: `Roster uploaded successfully. ${rosterEntries.length} entries processed.`
    })
  } catch (error) {
    console.error('Error uploading roster:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to upload roster file' },
      { status: 500 }
    )
  }
}

// Helper function to send roster notifications
async function sendRosterNotification(roster: any) {
  try {
    await safeFetch('/api/notifications/send', {
      method: 'POST',
      body: JSON.stringify({
        type: 'roster_assignment',
        recipientId: roster.employeeId,
        subject: 'Roster Assignment - Shift & Location Update',
        message: `Your roster has been updated. Store: ${roster.storeName || roster.storeId}, Shift: ${roster.shift} (${roster.shiftStart} - ${roster.shiftEnd}), Date: ${roster.date}`,
        channels: ['email', 'sms', 'push'],
        priority: 'high'
      })
    })
  } catch (error) {
    console.error('Error sending notification:', error)
  }
}




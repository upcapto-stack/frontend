import { NextRequest, NextResponse } from 'next/server'
import { safeFetch } from '@/lib/api-utils'

// POST /api/roster/sync-attendance - Sync attendance with roster
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { date, employeeId } = body

    if (!date) {
      return NextResponse.json(
        { success: false, error: 'Date is required' },
        { status: 400 }
      )
    }

    // Get roster for the date (GET /api/roster expects startDate & endDate, not date)
    const rosterResult = await safeFetch(
      `/api/roster?startDate=${date}&endDate=${date}${employeeId ? `&employeeId=${employeeId}` : ''}`
    )

    // GET /api/roster returns { success: true, data: rosterArray }; backend may use data.roster
    const rosterEntries = Array.isArray(rosterResult.data)
      ? rosterResult.data
      : Array.isArray(rosterResult.data?.roster)
        ? rosterResult.data.roster
        : []

    if (!rosterResult.success || rosterEntries.length === 0) {
      return NextResponse.json(
        { success: false, error: 'No roster found for the specified date' },
        { status: 404 }
      )
    }
    const syncResults = []

    // Sync each roster entry with attendance
    for (const roster of rosterEntries) {
      try {
        // Get or create attendance record with roster store
        const attendanceResult = await safeFetch('/api/attendance', {
          method: 'POST',
          body: JSON.stringify({
            employeeId: roster.employeeId,
            date: roster.date,
            storeId: roster.storeId, // Use roster store for attendance
            shift: roster.shift,
            shiftStart: roster.shiftStart,
            shiftEnd: roster.shiftEnd,
            source: 'roster_sync',
            rosterId: roster.id
          })
        })

        syncResults.push({
          employeeId: roster.employeeId,
          employeeName: roster.employeeName,
          storeId: roster.storeId,
          storeName: roster.storeName,
          success: attendanceResult.success,
          message: attendanceResult.success ? 'Synced successfully' : attendanceResult.error
        })
      } catch (error: unknown) {
        syncResults.push({
          employeeId: roster.employeeId,
          employeeName: roster.employeeName,
          storeId: roster.storeId,
          storeName: roster.storeName,
          success: false,
          message: (error as Error)?.message || 'Sync failed'
        })
      }
    }

    const successful = syncResults.filter(r => r.success).length
    const failed = syncResults.filter(r => !r.success).length

    return NextResponse.json({
      success: true,
      data: {
        total: syncResults.length,
        successful,
        failed,
        results: syncResults
      },
      message: `Attendance sync completed. ${successful} successful, ${failed} failed.`
    })
  } catch (error) {
    console.error('Error syncing attendance with roster:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to sync attendance with roster' },
      { status: 500 }
    )
  }
}







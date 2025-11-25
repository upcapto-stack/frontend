/**
 * CheckInWidget Unit Tests
 * Tests for check-in/check-out functionality
 */

import { render, screen, waitFor } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import CheckInWidget from '@/widgets/CheckInWidget'

// Mock dependencies
vi.mock('@/hooks/useWorkforceSocket')
vi.mock('@/lib/api/workforceApi')
vi.mock('@/hooks/useAuth')

describe('CheckInWidget', () => {
  const mockUser = {
    id: 'emp_123',
    name: 'Test Employee',
    email: 'test@example.com',
    role: 'employee'
  }

  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('renders check-in button when not checked in', async () => {
    // Mock API responses
    const { workforceApi } = await import('@/lib/api/workforceApi')
    vi.mocked(workforceApi.getAttendance).mockResolvedValue({
      success: true,
      data: []
    })

    render(<CheckInWidget user={mockUser} />)

    await waitFor(() => {
      expect(screen.getByText('Check In')).toBeInTheDocument()
    })
  })

  it('displays check-out button when checked in', async () => {
    const { workforceApi } = await import('@/lib/api/workforceApi')
    vi.mocked(workforceApi.getAttendance).mockResolvedValue({
      success: true,
      data: [{
        id: 'att_123',
        employeeId: 'emp_123',
        date: new Date().toISOString().split('T')[0],
        checkIn: '09:00',
        checkOut: null,
        status: 'Present'
      }]
    })

    render(<CheckInWidget user={mockUser} />)

    await waitFor(() => {
      expect(screen.getByText('Check Out')).toBeInTheDocument()
    })
  })

  // Add more tests for:
  // - GPS location handling
  // - Roster validation
  // - WebSocket event handling
  // - Error states
})

